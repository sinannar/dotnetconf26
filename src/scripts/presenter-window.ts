import { isPresenterState, isRoom, presenterKeyAction, previewUrl, type PresenterCommand, type PresenterState } from '../lib/presenter-protocol';

export function initializePresenterWindow(): void {
  const status = document.querySelector<HTMLElement>('#presenter-status')!;
  const timer = document.querySelector<HTMLElement>('#presenter-timer')!;
  const frame = document.querySelector<HTMLIFrameElement>('#presenter-current')!;
  const nextFrame = document.querySelector<HTMLIFrameElement>('#presenter-next-preview')!;
  const nextFrameContainer = document.querySelector<HTMLElement>('#presenter-next-frame')!;
  const position = document.querySelector<HTMLElement>('#presenter-position')!;
  const sectionLabel = document.querySelector<HTMLElement>('#presenter-section')!;
  const nextPanel = document.querySelector<HTMLElement>('#presenter-next-panel')!;
  const nextBadge = document.querySelector<HTMLElement>('#presenter-next-badge')!;
  const nextDetail = document.querySelector<HTMLElement>('#presenter-next-detail')!;
  const transitionText = document.querySelector<HTMLElement>('#presenter-transition')!;
  const nextTitle = document.querySelector<HTMLElement>('#presenter-next-title')!;
  const notes = document.querySelector<HTMLElement>('#presenter-notes')!;
  const map = document.querySelector<HTMLElement>('#presenter-map')!;
  const notesView = document.querySelector<HTMLElement>('#presenter-notes-view')!;
  const mapView = document.querySelector<HTMLElement>('#presenter-map-view')!;
  const notesTab = document.querySelector<HTMLButtonElement>('#presenter-show-notes')!;
  const mapTab = document.querySelector<HTMLButtonElement>('#presenter-show-map')!;
  const home = document.querySelector<HTMLButtonElement>('#presenter-home')!;
  const previous = document.querySelector<HTMLButtonElement>('#presenter-previous')!;
  const next = document.querySelector<HTMLButtonElement>('#presenter-next')!;
  // Previews render the deck at a projector-sized viewport and scale down, so they match the audience view.
  const previewWidth = 1920;
  const fitPreviews = () => document.querySelectorAll<HTMLElement>('.presenter-frame').forEach((container) => {
    if (container.clientWidth) container.style.setProperty('--preview-scale', String(container.clientWidth / previewWidth));
  });
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(fitPreviews);
    document.querySelectorAll<HTMLElement>('.presenter-frame').forEach((container) => observer.observe(container));
  }
  fitPreviews();
  // Timer: starts on the first move, can be paused, and warns as the target length approaches.
  const clockLabel = document.querySelector<HTMLElement>('#presenter-clock')!;
  const pause = document.querySelector<HTMLButtonElement>('#presenter-pause')!;
  const targetInput = document.querySelector<HTMLInputElement>('#presenter-target')!;
  const stored = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
  const store = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* Storage may be unavailable. */ } };
  const targetKey = 'keynote-presenter-target-minutes';
  const savedTarget = Number(stored(targetKey));
  if (savedTarget >= 5 && savedTarget <= 240) targetInput.value = String(savedTarget);
  const targetMinutes = () => { const value = Number(targetInput.value); return value >= 5 && value <= 240 ? value : 47; };
  let timerState: 'idle' | 'running' | 'paused' = 'idle'; let banked = 0; let runningSince = 0;
  const elapsedSeconds = () => Math.max(0, Math.floor((banked + (timerState === 'running' ? Date.now() - runningSince : 0)) / 1000));
  const format = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  const setTimerState = (next: 'idle' | 'running' | 'paused') => {
    if (next === 'running' && timerState !== 'running') runningSince = Date.now();
    if (next !== 'running' && timerState === 'running') banked += Date.now() - runningSince;
    if (next === 'idle') banked = 0;
    timerState = next;
    pause.textContent = next === 'running' ? 'Pause' : next === 'paused' ? 'Resume' : 'Start';
    pause.setAttribute('aria-pressed', String(next === 'paused'));
    timer.dataset.state = next;
  };
  setTimerState('idle');
  let lastState: PresenterState | null = null; let firstPosition = '';
  const tick = () => {
    const seconds = elapsedSeconds(); const target = targetMinutes() * 60;
    timer.textContent = format(seconds);
    timer.dataset.level = seconds >= target - 120 ? 'danger' : seconds >= target - 420 ? 'warn' : '';
    const now = new Date(); clockLabel.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    renderPace();
  };
  pause.addEventListener('click', () => { setTimerState(timerState === 'running' ? 'paused' : 'running'); tick(); });
  document.querySelector('#presenter-reset')!.addEventListener('click', () => {
    setTimerState('idle'); firstPosition = lastState ? `${lastState.index}:${lastState.step}` : ''; tick();
  });
  targetInput.addEventListener('change', () => { targetInput.value = String(targetMinutes()); store(targetKey, targetInput.value); tick(); });
  // Pacing: weight each scene by its reveals, then project where the current pace ends at the target time.
  const sceneWeight = (scene: PresenterState['scenes'][number]) => scene.section ? 1 + 0.25 * (scene.steps ?? 0) : 0.4;
  const progressBar = document.querySelector<HTMLElement>('#presenter-progress')!;
  const paceText = document.querySelector<HTMLElement>('#presenter-pace-text')!;
  let barSignature = '';
  const renderPace = () => {
    const state = lastState; if (!state) return;
    const weights = state.scenes.map(sceneWeight); const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
    const before = weights.slice(0, state.index).reduce((sum, weight) => sum + weight, 0);
    const done = before + weights[state.index] * (state.step / ((state.steps || 0) + 1));
    const signature = JSON.stringify(state.scenes);
    if (signature !== barSignature) {
      barSignature = signature; progressBar.replaceChildren();
      const groups: { name: string; weight: number }[] = [];
      state.scenes.forEach((scene, index) => {
        const name = scene.section || 'Opening';
        if (groups.at(-1)?.name === name) groups.at(-1)!.weight += weights[index]; else groups.push({ name, weight: weights[index] });
      });
      for (const group of groups) {
        const segment = document.createElement('span'); segment.className = 'presenter-progress-segment';
        segment.style.flexGrow = String(group.weight); segment.title = group.name; segment.textContent = group.name;
        progressBar.append(segment);
      }
      const fill = document.createElement('span'); fill.className = 'presenter-progress-fill';
      const projected = document.createElement('span'); projected.className = 'presenter-progress-projected'; projected.title = 'Projected position at the target time';
      progressBar.append(fill, projected);
    }
    progressBar.querySelector<HTMLElement>('.presenter-progress-fill')!.style.width = `${(done / total) * 100}%`;
    const projectedMarker = progressBar.querySelector<HTMLElement>('.presenter-progress-projected')!;
    const seconds = elapsedSeconds(); const target = targetMinutes() * 60;
    if (timerState === 'idle') { projectedMarker.hidden = true; paceText.textContent = `Target ${targetMinutes()} min. The timer starts when you first move.`; return; }
    if (seconds < 120 || done <= 0) { projectedMarker.hidden = true; paceText.textContent = 'Measuring your pace…'; return; }
    const perWeight = seconds / done; const remaining = target - seconds;
    if (remaining <= 0) { projectedMarker.hidden = true; paceText.textContent = `Over the ${targetMinutes()} min target by ${format(-remaining)}.`; return; }
    const reach = done + remaining / perWeight;
    projectedMarker.hidden = false; projectedMarker.style.left = `${Math.min(100, (reach / total) * 100)}%`;
    if (reach >= total) { paceText.textContent = `At this pace you finish everything with ${Math.round((target - total * perWeight) / 60)} min to spare.`; return; }
    let cumulative = 0; let landing = state.scenes.length - 1;
    for (const [index, weight] of weights.entries()) { cumulative += weight; if (cumulative >= reach) { landing = index; break; } }
    const scene = state.scenes[landing];
    paceText.textContent = `At this pace you reach ${landing + 1} · ${scene.title}${scene.section ? ` (${scene.section})` : ''} by ${targetMinutes()}:00.`;
  };
  const clock = window.setInterval(tick, 1000);
  const room = location.hash.slice(1);
  history.replaceState(null, '', location.pathname + location.search);
  let channel: BroadcastChannel | null = null; let lastSeen = 0; let monitor: number | undefined; let connected = false;
  const disconnected = (message: string) => {
    connected = false; status.textContent = message; home.disabled = previous.disabled = next.disabled = true;
    map.querySelectorAll('button').forEach((button) => { button.disabled = true; });
  };
  // The notes and map panel can be hidden completely so the previews get the full width.
  const grid = document.querySelector<HTMLElement>('.presenter-grid')!;
  const togglePanel = document.querySelector<HTMLButtonElement>('#presenter-toggle-panel')!;
  const panelKey = 'keynote-presenter-panel-hidden';
  const setPanelHidden = (hidden: boolean) => {
    grid.classList.toggle('is-panel-hidden', hidden);
    togglePanel.textContent = hidden ? 'Show notes' : 'Hide notes';
    togglePanel.title = `${hidden ? 'Show' : 'Hide'} the notes and map panel (N or G)`;
    togglePanel.setAttribute('aria-expanded', String(!hidden));
    store(panelKey, hidden ? '1' : '0');
  };
  const panelHidden = () => grid.classList.contains('is-panel-hidden');
  togglePanel.addEventListener('click', () => setPanelHidden(!panelHidden()));
  const showSidebar = (view: 'notes' | 'map') => {
    setPanelHidden(false);
    notesView.hidden = view !== 'notes'; mapView.hidden = view !== 'map';
    if (view === 'map') map.querySelector<HTMLElement>('button[aria-current="true"]')?.scrollIntoView?.({ block: 'center' });
    notesTab.setAttribute('aria-pressed', String(view === 'notes'));
    mapTab.setAttribute('aria-pressed', String(view === 'map'));
  };
  notesTab.addEventListener('click', () => showSidebar('notes'));
  setPanelHidden(stored(panelKey) === '1');
  const notesScaleKey = 'keynote-presenter-notes-scale';
  let notesScale = Number(stored(notesScaleKey)) || 1;
  const applyNotesScale = (value: number) => {
    notesScale = Math.min(1.8, Math.max(0.8, Math.round(value * 10) / 10));
    document.querySelector<HTMLElement>('.presenter-grid')!.style.setProperty('--notes-scale', String(notesScale));
    store(notesScaleKey, String(notesScale));
  };
  applyNotesScale(notesScale);
  document.querySelector('#presenter-text-smaller')!.addEventListener('click', () => applyNotesScale(notesScale - 0.1));
  document.querySelector('#presenter-text-larger')!.addEventListener('click', () => applyNotesScale(notesScale + 0.1));
  mapTab.addEventListener('click', () => showSidebar('map'));
  const cleanup = () => { if (channel) { try { channel.postMessage({ type: 'closed' }); } catch { /* Already closed. */ } channel.close(); channel = null; } clearInterval(clock); if (monitor !== undefined) clearInterval(monitor); };
  window.addEventListener('pagehide', cleanup, { once: true });
  if (!isRoom(room) || typeof BroadcastChannel === 'undefined') { disconnected('No local presenter session is available. Open this window from the keynote.'); return; }
  try { channel = new BroadcastChannel(`keynote-presenter-${room}`); } catch { disconnected('Local presenter connection is unavailable.'); return; }
  const send = (command: PresenterCommand) => {
    if (!connected) return;
    try { channel?.postMessage({ type: 'command', command }); } catch { disconnected('Presenter connection was lost.'); }
  };
  home.addEventListener('click', () => send({ type: 'home' })); previous.addEventListener('click', () => send({ type: 'previous' })); next.addEventListener('click', () => send({ type: 'next' }));
  map.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('button[data-index]') : null;
    if (target && map.contains(target) && !target.disabled) send({ type: 'goto', index: Number(target.dataset.index) });
  });
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    const action = presenterKeyAction(event.key, {
      editing: !!(target?.isContentEditable || target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')),
      interactive: !!target?.closest('button, a'),
      modified: event.altKey || event.ctrlKey || event.metaKey,
    });
    const editing = !!target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])');
    if (!action && /^[1-9]$/.test(event.key) && !editing && !event.altKey && !event.ctrlKey && !event.metaKey && lastState && connected) {
      const sections = [...new Set(lastState.scenes.map((scene) => scene.section).filter(Boolean))];
      const section = sections[Number(event.key) - 1];
      const index = section ? lastState.scenes.findIndex((scene) => scene.section === section) : -1;
      if (index >= 0) { event.preventDefault(); send({ type: 'goto', index }); }
      return;
    }
    if (!action) return;
    if (action === 'map' || action === 'notes') {
      event.preventDefault();
      const open = !panelHidden() && !(action === 'map' ? mapView : notesView).hidden;
      if (open) setPanelHidden(true); else showSidebar(action);
      return;
    }
    if (connected) { event.preventDefault(); send({ type: action }); }
  });
  // Move an already loaded preview in place; reloading it would briefly flash the home scene.
  const showPreview = (target: HTMLIFrameElement, url: string) => {
    try {
      const view = target.contentWindow;
      if (target.dataset.loaded === 'true' && view && view.location.pathname === new URL(url).pathname) {
        if (view.location.href !== url) { view.history.replaceState(null, '', url); view.dispatchEvent(new Event('hashchange')); }
        return;
      }
    } catch { /* Fall back to loading the address. */ }
    if (target.getAttribute('src') !== url) { target.dataset.loaded = 'false'; target.src = url; }
  };
  [frame, nextFrame].forEach((target) => target.addEventListener('load', () => { if (target.getAttribute('src')) target.dataset.loaded = 'true'; if (target === nextFrame) markUpcoming(); }));
  // Outline the bullet that the next step reveals inside the "Up next" preview.
  function markUpcoming() {
    try {
      const doc = nextFrame.contentDocument; const state = lastStateForMark;
      if (!doc?.body) return;
      if (!doc.getElementById('presenter-upcoming-style')) {
        const style = doc.createElement('style'); style.id = 'presenter-upcoming-style';
        style.textContent = '.presenter-upcoming{outline:6px solid #c8b7ff!important;outline-offset:6px;border-radius:.75rem;box-shadow:0 0 0 14px #c8b7ff33!important}';
        doc.head.append(style);
      }
      doc.querySelectorAll('.presenter-upcoming').forEach((element) => element.classList.remove('presenter-upcoming'));
      if (!state || state.nextId !== state.id || state.nextStep < 1) return;
      const scene = [...doc.querySelectorAll<HTMLElement>('[data-scene]')].find((element) => element.dataset.scene === state.nextId);
      scene?.querySelectorAll('[data-reveal]')[state.nextStep - 1]?.classList.add('presenter-upcoming');
    } catch { /* The preview may not be ready yet. */ }
  }
  let lastStateForMark: PresenterState | null = null;
  let mapSignature = '';
  const render = (state: PresenterState, path: string) => {
    const url = previewUrl(path, state.id, state.step, location.origin);
    const nextUrl = state.nextId ? previewUrl(path, state.nextId, state.nextStep, location.origin) : null;
    if (!url || (state.nextId && !nextUrl)) { disconnected('Invalid presentation preview address.'); return; }
    lastStateForMark = state;
    showPreview(frame, url);
    nextFrameContainer.hidden = !nextUrl;
    if (nextUrl) showPreview(nextFrame, nextUrl);
    else { nextFrame.removeAttribute('src'); delete nextFrame.dataset.loaded; }
    position.textContent = `${state.index + 1} / ${state.count} · ${state.title}${state.steps ? ` · Step ${state.step} / ${state.steps}` : ''}`;
    const sections = [...new Set(state.scenes.map((scene) => scene.section).filter(Boolean))];
    sectionLabel.replaceChildren();
    if (state.section) {
      const inSection = state.scenes.filter((scene) => scene.section === state.section);
      const place = inSection.findIndex((scene) => scene.index === state.index) + 1;
      const left = sections.length - sections.indexOf(state.section) - 1;
      const name = document.createElement('strong'); name.textContent = state.section;
      sectionLabel.append(name, ` · slide ${place} of ${inSection.length} · ${left ? `${left} section${left === 1 ? '' : 's'} left` : 'last section'}`);
    } else sectionLabel.textContent = 'Opening';
    const nextScene = state.scenes.find((scene) => scene.id === state.nextId);
    const kind = !state.nextId ? 'end' : state.nextId === state.id ? 'step' : nextScene?.section && nextScene.section !== state.section ? 'section' : 'slide';
    nextPanel.dataset.kind = kind;
    nextBadge.hidden = false;
    nextBadge.textContent = kind === 'step' ? `Step ${state.nextStep} of ${state.steps}` : kind === 'section' ? `New section · ${nextScene!.section}` : kind === 'slide' ? 'New slide' : 'End';
    nextTitle.textContent = kind === 'end' ? 'End of presentation' : kind === 'step' ? 'Next bullet' : state.nextTitle;
    nextDetail.textContent = state.nextDetail || '';
    markUpcoming();
    const signature = JSON.stringify(state.scenes);
    if (signature !== mapSignature) {
      mapSignature = signature; map.replaceChildren();
      // Group consecutive scenes by section; scenes without one form the opening group.
      let list: HTMLOListElement | null = null; let current: string | null = null;
      for (const scene of state.scenes) {
        const section = scene.section || 'Opening';
        if (!list || section !== current) {
          current = section;
          const group = document.createElement('section'); group.className = 'presenter-map-group';
          const heading = document.createElement('h3');
          const jumpButton = document.createElement('button'); jumpButton.type = 'button'; jumpButton.className = 'presenter-map-section';
          jumpButton.dataset.index = String(scene.index); jumpButton.textContent = section; jumpButton.title = `Jump to ${section}`;
          const count = document.createElement('span'); count.className = 'presenter-map-count';
          list = document.createElement('ol');
          heading.append(jumpButton, count); group.append(heading, list); map.append(group);
        }
        const item = document.createElement('li');
        const button = document.createElement('button'); button.type = 'button'; button.dataset.index = String(scene.index);
        const number = document.createElement('span'); number.className = 'presenter-map-number'; number.textContent = String(scene.index + 1);
        button.append(number, ` ${scene.title}`);
        item.append(button); list.append(item);
      }
      map.querySelectorAll('.presenter-map-group').forEach((group) => {
        group.querySelector('.presenter-map-count')!.textContent = `${group.querySelectorAll('li button').length}`;
      });
    }
    map.querySelectorAll<HTMLButtonElement>('button').forEach((button) => { button.disabled = false; });
    map.querySelectorAll<HTMLButtonElement>('li button').forEach((button) => {
      if (Number(button.dataset.index) === state.index) {
        button.setAttribute('aria-current', 'true');
        if (!mapView.hidden) button.scrollIntoView?.({ block: 'nearest' });
      } else button.removeAttribute('aria-current');
    });
    notes.replaceChildren();
    for (const [label, items] of [['Talking points', state.notes.talkingPoints], ['Technical details', state.notes.technicalDetails]] as const) {
      const heading = document.createElement('h3'); heading.textContent = label; const list = document.createElement('ul');
      for (const text of items) { const item = document.createElement('li'); item.textContent = text; list.append(item); }
      if (!items.length) { const item = document.createElement('li'); item.textContent = 'None'; list.append(item); } notes.append(heading, list);
    }
    transitionText.textContent = state.notes.transition || 'None';
    home.disabled = state.index === 0 && state.step === 0; previous.disabled = state.index === 0 && state.step === 0; next.disabled = state.index === state.count - 1 && state.step >= state.steps;
    connected = true; status.textContent = 'Connected locally';
    const key = `${state.index}:${state.step}`;
    if (!lastState) firstPosition = key;
    lastState = state;
    if (timerState === 'idle' && firstPosition && key !== firstPosition) setTimerState('running');
    tick();
  };
  channel.onmessage = (event: MessageEvent<unknown>) => {
    const data = event.data;
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    const message = data as Record<string, unknown>;
    if (message.type === 'closed') { disconnected('The keynote window closed.'); channel?.close(); channel = null; if (monitor !== undefined) clearInterval(monitor); }
    else if (message.type === 'state' && isPresenterState(message.state) && typeof message.path === 'string') { lastSeen = Date.now(); render(message.state, message.path); }
  };
  channel.postMessage({ type: 'hello' });
  monitor = window.setInterval(() => {
    if (lastSeen && Date.now() - lastSeen > 5000) disconnected('Keynote connection lost. Waiting to reconnect…');
    else if (!lastSeen) disconnected('Waiting for the keynote window…');
    try { channel?.postMessage({ type: 'ping' }); } catch { disconnected('Presenter connection was lost.'); }
  }, 2000);
}
