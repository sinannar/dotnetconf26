# DotNew 11 News

## [Runtime News](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/runtime)

### Runtime Async
.NET 11 introduces runtime-native async (Runtime Async V2), a significant step toward replacing compiler-generated async state machines with runtime-managed suspension and resumption. Instead of the compiler emitting state-machine classes, the runtime itself tracks async execution, producing cleaner stack traces, better debuggability, and lower overhead.

To enable Runtime Async in a project that targets net11.0, add the following property to your project file:
```xml
<PropertyGroup>
  <Features>runtime-async=on</Features>
</PropertyGroup>
```
A net11.0 project no longer requires `<EnablePreviewFeatures>true</EnablePreviewFeatures>` to use Runtime Async.

### Cleaner live stack traces

The most visible improvement is in live stack traces—what profilers, debuggers, and new StackTrace() see during execution. With compiler-generated async, each async method produces multiple frames from state-machine infrastructure. With Runtime Async, the actual methods appear directly on the call stack.

```csharp
// To enable runtime async, add the following to your .csproj:
//   <Features>runtime-async=on</Features>

await OuterAsync();

static async Task OuterAsync()
{
    await Task.CompletedTask;
    await MiddleAsync();
}

static async Task MiddleAsync()
{
    await Task.CompletedTask;
    await InnerAsync();
}

static async Task InnerAsync()
{
    await Task.CompletedTask;
    Console.WriteLine(new StackTrace(fNeedFileInfo: true));
}
```

Without `runtime-async` 13 frames, state-machine infrastructure visible:
```log
   at Program.<<Main>$>g__InnerAsync|0_2() in Program.cs:line 24
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<<Main>$>g__InnerAsync|0_2()
   at Program.<<Main>$>g__MiddleAsync|0_1() in Program.cs:line 14
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<<Main>$>g__MiddleAsync|0_1()
   at Program.<<Main>$>g__OuterAsync|0_0() in Program.cs:line 8
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<<Main>$>g__OuterAsync|0_0()
   at Program.<Main>$(String[] args) in Program.cs:line 3
   at System.Runtime.CompilerServices.AsyncMethodBuilderCore.Start[TStateMachine](...)
   at Program.<Main>$(String[] args)
   at Program.<Main>(String[] args)
```

With `runtime-async` 5 frames, the real call chain:
```log
   at Program.<<Main>$>g__InnerAsync|0_2() in Program.cs:line 24
   at Program.<<Main>$>g__MiddleAsync|0_1() in Program.cs:line 14
   at Program.<<Main>$>g__OuterAsync|0_0() in Program.cs:line 8
   at Program.<Main>$(String[] args) in Program.cs:line 3
   at Program.<Main>(String[] args)
```

### Runtime Async performance improvements
Runtime Async includes several performance improvements:
- <strong>JIT async support:</strong> The JIT compiles a dedicated runtime-async version of a synchronous, task-returning method rather than delegating through a thunk. The JIT turns the method's tail calls into runtime-async calls and awaits the task that would otherwise be returned, eliminating an extra layer of indirection.
- <strong>Tail-merged suspension points:</strong> The JIT tail-merges async suspension points so generated code is smaller.
- <strong>Cached continuations:</strong> Continuations used for runtime-async callable task thunks are cached and reused.
- <strong>Pooled methods opt out:</strong> Methods that are already pooled opt out of runtime-async, avoiding redundant work.
- <strong>Tiered async compilation:</strong> Async versions now flow through tiered compilation, so hot async methods get tier 1 optimizations after warm-up.
- <strong>Task and ValueTask factory intrinsics:</strong> The JIT recognizes common factories, such as Task.FromResult, Task.CompletedTask, and ValueTask.FromResult, and folds them into faster async paths.
- <strong>Tail-await optimizations:</strong> Implicit tailcalls from async methods are enabled again when the method directly returns another async result, and await Task.Yield() avoids extra allocations in runtime-async paths.


### JIT improvements

- <strong>Bounds check elimination:</strong> The just-in-time (JIT) compiler now eliminates bounds checks for the common pattern where an index plus a constant is compared against a length, such as `i + cns < len`. It also eliminates more redundant bounds checks for index-from-end access (for example, `values[^1]`). These improvements reduce redundant checks in tight loops and improve throughput for array and span operations.
- <strong>Redundant checked context removal:</strong> The JIT can now prove and remove redundant checked arithmetic contexts—for example, when a value is already known to be in range. This optimization eliminates unnecessary overflow checks in generated code.
- <strong>Switch expression folding:</strong> Multi-target `switch` expressions now fold into simpler branchless checks when the targets are a small set of constants, for example `x is 0 or 1 or 2 or 3 or 4`.
- <strong>Faster uint-to-float/double casts:</strong> Casting `uint` to `float` or `double` is faster on pre-AVX-512 x86 hardware.
- <strong>SVE2 intrinsics:</strong> New Arm SVE2 (Scalable Vector Extension 2) intrinsics are available: `ShiftRightLogicalNarrowingSaturate(Even|Odd)`. These expand the set of vectorized operations available on Arm hardware that supports SVE2.
- <strong>`Math.BigMul` on x64:</strong> `Math.BigMul(long, long, out long)` is now significantly faster on x64. The JIT generates a single `MUL r/m64` instruction when both operands are 64-bit values and the caller requests the high half of the result, eliminating the previous helper call.
- <strong>Single-IG prolog restriction removed:</strong> The JIT no longer requires the function prolog to fit in a single instruction group (IG). Complex prologues with many saved registers, large stack allocations, or runtime-async state setup no longer trigger fallback paths.
- <strong>`SELECT(cond, cns, cns)` folding:</strong> The JIT now folds conditional selects whose two branches both produce the same constant into just that constant—for example, `condition ? 42 : 42` becomes 42. This fold eliminates unnecessary comparisons that can appear after earlier optimizations unify branches.
- <strong>AVX-VNNI-512 intrinsics:</strong> [System.Runtime.Intrinsics.X86.AvxVnni.V512](https://learn.microsoft.com/en-us/dotnet/api/system.runtime.intrinsics.x86.avxvnni.v512) exposes 512-bit forms of the `AVX-VNNI` multiply-add intrinsics on CPUs with `AVX512-VNNI` support.
- <strong>Saturating floating-point conversions:</strong> Unchecked float and double conversions to small integer types now saturate to type bounds instead of wrapping through intermediate truncation.
- <strong>ARM64 `Vector<T>` by reference for SVE:</strong> When the runtime is compiled with ARM SVE support, `Vector<T>` values are passed by reference rather than by value, aligning with the ARM calling convention for scalable types and enabling better code generation for SVE-intensive code.

#### Constant-folding SequenceEqual
The JIT can now fold a `string.Equals` or `ReadOnlySpan<T>.SequenceEqual` call whose operands are both compile-time constants, replacing the byte-by-byte comparison with the constant `true` or `false` result. This matters most after inlining, when a caller passes another literal to a helper that compares against a known string. When `IsAdmin` is inlined into a caller that passes "Guest", the JIT sees `"Guest" == "Admin"` and folds it to `false`:

```csharp
static bool IsAdmin(string role) => role == "Admin";
```

The optimization applies to string literals, `const string` fields, and UTF-8 literals (for example, `"PNG"u8`).

#### Devirtualization improvements
The JIT can now devirtualize generic virtual methods, including non-shared generic virtual methods and shared generic virtual methods that don't require a runtime lookup. Default interface methods declared on generic interfaces can now be devirtualized as well.

In addition, the result of `Activator.CreateInstance<T>()` is now treated as having an exact type, allowing the JIT to devirtualize subsequent calls made on the returned object.

These improvements unlock further downstream optimizations such as inlining and constant folding, reducing runtime dispatch overhead and improving performance. For example:

```csharp
IfaceGeneric<string> caller = new Caller<string>();
Iface obj = Activator.CreateInstance<Impl>();
caller.DefaultImpl(obj, "test"); // Can be optimized down to Console.WriteLine("test")

interface Iface
{
    void GenericMethod<T>(T value);
}

interface IfaceGeneric<T>
{
    void DefaultImpl(Iface obj, T value) => obj.GenericMethod(value);
}

class Impl : Iface
{
    public void GenericMethod<T>(T value) => Console.WriteLine(value);
}

class Caller<T> : IfaceGeneric<T>
{
}
```

Here the JIT can determine the exact implementation behind both interface calls, devirtualize them, inline through the call chain, and ultimately fold the code down to the equivalent of `Console.WriteLine("test")`.

#### Eliminating bounds checks after an empty-span guard
The JIT now picks up the `length != 0` assertion from an empty-span check and uses it to prove the bounds check on the first element succeeds:

```csharp
if (!span.IsEmpty && span[0] == value)
{
    // The bounds check on span[0] is now eliminated.
}
```

#### Redundant branch and test elimination
When an outer predicate is already implied by an inner branch, the JIT now removes the redundant outer check. Similarly, when code assigns a value in a conditional and then immediately tests it, the second test is eliminated:

```csharp
if (x > 0)
{
    if (x > 1) S();  // The outer x > 0 check is folded away.
}

int y = condition ? 1 : 2;
if (y == 1) A(); else B();  // The y == 1 test is eliminated;
                             // each branch of the ternary goes directly to A() or B().
```

These optimizations are most visible after inlining, where guards from different methods land in the same compiled body.


### WebAssembly improvements


#### Browser and WebAssembly Improvements:
- **WebCIL payload loading:** The runtime can now load WebCIL payloads directly, improving compatibility with browser-based deployment scenarios.
- **Better debugging symbols:** Symbol and stack trace quality for WebAssembly debugging has improved, making it easier to diagnose issues in browser-hosted .NET apps.
- **`float[]`, `Span<float>`, and `ArraySegment<float>` marshaling:** `float[]`, `Span<float>`, and `ArraySegment<float>` are now marshaled more directly across JavaScript boundaries, reducing overhead for interop-heavy code.

#### CoreCLR-on-WebAssembly Improvements:
- **WebCIL V1 is the default for CoreCLR WASM builds:** The shared WebCIL header gains a `TableBase` field (28 → 32 bytes). Both Mono and CoreCLR readers accept V0 and V1. Crossgen2's `WasmObjectWriter` produces V1 directly, and CoreCLR-flavored WASM SDK builds default `WasmWebcilVersion` to `V1`.
- **Native re-link works for CoreCLR WASM apps:** A full Emscripten-based pipeline replaces the previous stub targets. Re-linking `dotnet.native.wasm` from the runtime pack and including custom native code via `NativeFileReference` now works.
- **JavaScript minification in Release builds:** Browser CoreCLR Release builds ship minified JavaScript.
- **NativeAOT publish for WASM no longer drops package satellites:** Satellite assemblies from NuGet packages are now passed to ILC and pruned from the publish output, fixing localization for AOT-published apps that depend on packages such as `System.CommandLine`.




## [Librariees News](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries)

### [Process Api Expansion](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#process-api-expansion)

#### [Run-and-capture helpers](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#run-and-capture-helpers)
New one-shot APIs let you launch a process and get its result without manual setup:
```csharp
// One-shot capture: stdout and stderr together, plus exit code.
ProcessTextOutput result = await Process.RunAndCaptureTextAsync(
    "git", ["status", "--porcelain"]);

Console.WriteLine(result.StandardOutput);
Console.WriteLine($"Exit code: {result.ExitStatus.ExitCode}");
```

The full set of helpers includes:
- `Process.Run` and `Process.RunAsync` — launch a process and return an exit-status result.
- `Process.RunAndCaptureText` and `Process.RunAndCaptureTextAsync` — launch and capture stdout/stderr together with exit code.
- `Process.ReadAllText(Nullable<TimeSpan>)`, `Process.ReadAllBytes(Nullable<TimeSpan>)`, and their async variants — read a child process's standard output in a single call.
- `Process.ReadAllLines(Nullable<TimeSpan>)` — synchronously reads all lines of output from a child process, returning a sequence of - `ProcessOutputLine` values that distinguish stdout from stderr.
- `Process.ReadAllLinesAsync(CancellationToken)` — returns a stream of `ProcessOutputLine` values that distinguish stdout from stderr without string parsing.

#### [Fire-and-forget launches](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#fire-and-forget-launches)
- `Process.StartAndForget` — starts a child process when you don't intend to wait for it; the runtime detaches the handle automatically.
- `ProcessStartInfo.StartDetached` — detaches from the parent's session/console so the child can outlive a terminal exit.
- `ProcessStartInfo.KillOnParentExit` (Windows only) — the child is terminated when the parent process exits.

#### [SafeProcessHandle lifecycle methods](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#safeprocesshandle-lifecycle-methods)
`SafeProcessHandle` Provides a managed wrapper for a process handle. `SafeProcessHandle` gains lifecycle methods for advanced scenarios:
- `SafeProcessHandle.Start(ProcessStartInfo)` and a new `SafeProcessHandle.ProcessId` property — launch and identify processes without going through Process itself.
- `SafeProcessHandle.Kill()` and `SafeProcessHandle.Signal(PosixSignal)` — terminate or signal a process by handle.
- `SafeProcessHandle.WaitForExit()` and `SafeProcessHandle.WaitForExitAsync(CancellationToken)` — wait for a process to exit by handle.

#### [Suspended starts and process lookup](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#suspended-starts-and-process-lookup)
`System.Diagnostics.Process` adds finer control over starting and finding processes:
- `ProcessStartInfo.StartSuspended` starts a process in a suspended state on Windows and macOS. Pair it with `SafeProcessHandle.Resume()` to let it run once you've finished any setup, such as attaching a debugger or configuring job objects.
- `Process.TryGetProcessById(Int32, Process)` returns false instead of throwing when no process with the given ID exists.
- `Open(Int32)` and `TryOpen(Int32, SafeProcessHandle)` open a handle to an existing process by ID.

```csharp
var startInfo = new ProcessStartInfo("worker.exe") { StartSuspended = true };
using var process = Process.Start(startInfo)!;

// Attach diagnostics or configure job objects while the process is suspended,
// then call Resume to start execution once your setup is complete.
AttachProfiler(process);
process.SafeHandle.Resume();
```

### [In-memory stream adapters](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#in-memory-stream-adapters)
Four new `Stream` types wrap common in-memory data so you can pass them to any API that expects a `Stream`, without copying into a `MemoryStream` first:
- `ReadOnlyMemoryStream` exposes a `ReadOnlyMemory<byte>` as a read-only stream.
- `WritableMemoryStream` exposes a writable `Memory<byte>` as a fixed-size stream.
- `ReadOnlySequenceStream` exposes a `ReadOnlySequence<byte>` (for example, buffers from System.IO.Pipelines) as a stream without flattening it.
- `StringStream` reads a string or `ReadOnlyMemory<char>` as a stream using a specified encoding.

```csharp
using System.IO;
using System.Text;

// Pass a string to an API that takes a Stream, with no intermediate byte[] needed.
using Stream config = new StringStream(yamlText, Encoding.UTF8);
var settings = ParseConfiguration(config);

// Expose an existing buffer as a read-only stream, for example as an HTTP request body.
ReadOnlyMemory<byte> payload = GetPayload();
using Stream body = new ReadOnlyMemoryStream(payload);
await httpClient.PostAsync(uri, new StreamContent(body));
```
`ReadOnlySequenceStream` is especially useful with `System.IO.Pipelines`, because it streams directly over the segments of a `ReadOnlySequence<byte>` instead of allocating a contiguous copy.

### [Text, serialization, and data handling](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#text-serialization-and-data-handling)
- The `String` class now includes methods that accept `Rune` parameters, enabling you to search, replace, and manipulate strings using `Unicode` scalar values directly
- The `Char` struct now includes an `Char.Equals(Char, StringComparison)` method that accepts a `StringComparison` parameter, allowing you to compare characters using culture-aware or ordinal comparisons.
- The `TextInfo` class now provides `TextInfo.ToLower(Rune)` and `TextInfo.ToUpper(Rune)` methods that accept Rune parameters, enabling you to perform case conversions on individual Unicode scalar values.
- .NET 11 adds new APIs and overloads to the existing [Base64](https://learn.microsoft.com/en-us/dotnet/api/system.buffers.text.base64?view=net-11.0) type, providing comprehensive support for [Base64](https://learn.microsoft.com/en-us/dotnet/api/system.buffers.text.base64?view=net-11.0) encoding and decoding. These additions offer improved performance and flexibility compared to existing methods
- For a C# closed hierarchy, the serializer can infer the derived types, including generic specializations, and assign deterministic discriminators. [ref](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#polymorphic-hierarchy-support)

#### [Rune Struct](https://learn.microsoft.com/en-us/dotnet/api/system.text.rune?view=net-11.0)
Represents a Unicode scalar value ([ U+0000..U+D7FF ], inclusive; or [ U+E000..U+10FFFF ], inclusive).
```csharp
Rune a = new Rune(0x0061); // LATIN SMALL LETTER A
Rune b = new Rune(0x10421); // DESERET CAPITAL LETTER ER
Rune c = new Rune('a');
Rune d = new Rune('\ud83d', '\udd2e'); // U+1F52E CRYSTAL BALL
Rune rune = new Rune('\ud83d', '\udd2e'); // U+1F52E CRYSTAL BALL
int codePoint = rune.Value; // = 128302 decimal (= 0x1F52E)
```

#### [StringBuilder.MoveChunks](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#stringbuildermovechunks)
To transfer content without copying characters, use the new static `StringBuilder.MoveChunks(StringBuilder)` method, which moves all content from a source StringBuilder to a new StringBuilder. After the call, the source StringBuilder has a length of 0:
```csharp
var source = new StringBuilder("Hello, ");
source.Append("World!");

// MoveChunks transfers all content from source to a new StringBuilder.
// After the call, source contains no characters.
StringBuilder dest = StringBuilder.MoveChunks(source);
Console.WriteLine(dest);          // Hello, World!
Console.WriteLine(source.Length); // 0
```

#### [UTF validation and invalid-subsequence search](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#utf-validation-and-invalid-subsequence-search)
`System.Text.Unicode` has two new complementary features. `Utf16.IsValid(ReadOnlySpan<Char>)` answers whether a sequence is well-formed UTF-16 without scanning twice, and `Utf8.IndexOfInvalidSubsequence(ReadOnlySpan<Byte>)` / Utf16.`IndexOfInvalidSubsequence(ReadOnlySpan<Char>)` return the position of the first ill-formed code-unit sequence (or -1 for valid input). Together, these methods let parsers, validators, and serializers report precise errors instead of generic encoding-error messages.
```csharp
ReadOnlySpan<byte> bytes = [0xC3, 0x28]; // invalid UTF-8
int badIndex = Utf8.IndexOfInvalidSubsequence(bytes); // 0

ReadOnlySpan<char> chars = "valid \uD83D\uDC4D end"; // valid UTF-16 (👍 emoji)
bool ok = Utf16.IsValid(chars); // true
```

#### [Writer Reuse](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#polymorphic-hierarchy-support)
`Reset` accepts a `JsonWriterOptions` together with either a `Stream` or `IBufferWriter<T>`. After you flush one JSON document,you can reuse or pool the writer with a different output target and different options instead of constructing another writer instance:
```csharp
using var stream = new MemoryStream();
using var writer = new Utf8JsonWriter(stream, new JsonWriterOptions { Indented = true });
writer.WriteStartObject();
writer.WriteString("name", "example");
writer.WriteEndObject();
writer.Flush();

// Reset with different options for next use — no new allocation needed
stream.SetLength(0);
writer.Reset(stream, new JsonWriterOptions { Indented = false });
```

### [LINQ join improvements](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#linq-join-improvements)
LINQ adds join enhancements, including a new `FullJoin` operation and tuple-returning overloads for the existing `Join` and `GroupJoin` methods. These APIs are available on `Enumerable`, `Queryable`, and `AsyncEnumerable`.

#### [LeftJoin, RightJoin, and FullJoin](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#leftjoin-rightjoin-and-fulljoin)
Because the three outer-join operations return tuples directly, you can work with them easily using pattern matching and deconstruction:
- `Enumerable.LeftJoin` — Returns all elements from the left (outer) sequence. When there's no matching element in the right (inner) sequence, the inner element is `default` (typically `null` for reference types).
- `Enumerable.RightJoin` — Returns all elements from the right (inner) sequence. When there's no matching element in the left (outer) sequence, the outer element is `default` (typically `null` for reference types).
- `Enumerable.FullJoin` — Returns all elements from both sequences, using `default` on either side when there's no match.
```csharp
var products = new List<(int Id, string Name, string? Category)>
{
    (1, "Laptop", "Electronics"),
    (2, "Mouse", "Electronics"),
    (3, "Orphan", null), // No matching category
};
var categories = new List<(string Name, string Description)>
{
    ("Electronics", "Electronic devices"),
    ("Furniture", "Office furniture"), // No matching product
};

// LeftJoin: all products, matched categories (null if none)
var leftJoined = products.LeftJoin(
    categories,
    p => p.Category,
    c => c.Name);

foreach (var (product, category) in leftJoined)
    Console.WriteLine($"{product.Name}: {category.Description ?? "(none)"}");
// Laptop: Electronic devices
// Mouse: Electronic devices
// Orphan: (none)

// FullJoin: all products and categories, paired where they match
var fullJoined = products.FullJoin(
    categories,
    p => p.Category,
    c => c.Name);

foreach (var (product, category) in fullJoined)
    Console.WriteLine(
        $"{product.Name ?? "(none)"}: {category.Description ?? "(none)"}");
// Laptop: Electronic devices
// Mouse: Electronic devices
// Orphan: (none)
// (none): Office furniture
```

#### [Tuple-returning Join and GroupJoin overloads](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries#tuple-returning-join-and-groupjoin-overloads)
New overloads of `Enumerable.Join` and `Enumerable.GroupJoin` return tuples directly without requiring a result selector, and accept an optional `IEqualityComparer<T>` parameter. The optional comparer overload is also available on the `FullJoin`, `LeftJoin`, and `RightJoin` operations.
```csharp
var products = new[] { (Id: 1, Name: "Laptop"), (Id: 2, Name: "Mouse") };
var orders = new[] { (ProductId: 1, Qty: 3), (ProductId: 1, Qty: 1) };

var result = products.Join(orders, p => p.Id, o => o.ProductId);
foreach (var (product, order) in result)
    Console.WriteLine($"{product.Name}: qty={order.Qty}");
// Laptop: qty=3
// Laptop: qty=1
```


## [SDK News](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk)

### SDK footprint
