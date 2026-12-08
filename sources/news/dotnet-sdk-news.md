## [SDK News](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk)

### [Solution filter CLI support](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#solution-filter-cli-support)
dotnet sln can now create and edit solution filters (.slnf) directly from the CLI. Solution filters let large repositories load or build a subset of projects without changing the main solution. The supported operations mirror the existing dotnet sln commands:
```sh
dotnet new slnf --parent-solution MySolution.slnx --name Tests
dotnet sln Tests.slnf add tests/Tests/Tests.csproj
dotnet sln Tests.slnf add src/Lib/Lib.csproj
dotnet sln Tests.slnf list
dotnet sln Tests.slnf remove src/Lib/Lib.csproj
```

### [File-based apps split across files](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#file-based-apps-split-across-files)
File-based apps now support an `#:include` directive, so you can move shared helpers into separate files without giving up the file-based workflow:
```csharp
#:include helpers.cs
#:include models/customer.cs

Console.WriteLine(Helpers.FormatOutput(new Customer()));
```

### [Quoted values and item metadata in file-based directives](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#quoted-values-and-item-metadata-in-file-based-directives)

In a file-based app, a `#:property` directive can use a quoted value that contains spaces. The `#:package`, `#:project`, and `#:ref` directives also accept trailing `Name=Value` tokens that set MSBuild item metadata. The following example sets two quoted properties and uses the Aliases metadata on a package directive, so the app references the package through the resulting C# extern alias:
```csharp
#:property Company="Contoso Tools"
#:property AssemblyTitle="Contoso Directive Demo"
#:package System.CommandLine@2.0.1 Aliases=CommandLine

extern alias CommandLine;
Console.WriteLine(typeof(CommandLine::System.CommandLine.RootCommand).Assembly.GetName().Name);
```

Run the file with `dotnet run Program.cs`. The quoted value becomes the generated assembly's Company metadata, and the CommandLine alias qualifies types from the `System.CommandLine` package. For the supported directives and the broader workflow, see [File-based apps](https://learn.microsoft.com/en-nz/dotnet/core/sdk/file-based-apps).

### [File-based apps reuse Native AOT build outputs](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#file-based-apps-reuse-native-aot-build-outputs)
The Native AOT command-line path can reuse existing build outputs when it runs an unchanged file-based app. Supported cached launches include `dotnet run --file app.cs`, `dotnet run app.cs`, and `dotnet app.cs`. If the cached output doesn't match the current command arguments, the CLI falls back to the managed path.

`dotnet format` also accepts a file-based app:
```sh
dotnet format app.cs
```
When a repository enables the SDK artifacts layout, file-based app outputs are placed under that repository's artifacts directory instead of the default per-user cache.

### [Pass environment variables with dotnet run](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#pass-environment-variables-with-dotnet-run)
`dotnet run -e KEY=VALUE` passes environment variables to the launched app from the command line, without requiring you to export shell state or edit launch profiles:
```sh
dotnet run -e ASPNETCORE_ENVIRONMENT=Development -e LOG_LEVEL=Debug
```
Environment variables passed this way are available to MSBuild logic as `RuntimeEnvironmentVariable` items.

### [dotnet watch improvements](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#dotnet-watch-improvements)
.NET 11 adds several `dotnet watch` improvements for long-running local development loops:
- Aspire integration: `dotnet watch` can now integrate with Aspire app hosts, enabling hot-reload workflows across the full Aspire application model.
- Crash recovery: When the app crashes, `dotnet watch` automatically relaunches it on the next relevant file change.
- Windows desktop support: Ctrl+C handling is improved for Windows desktop apps such as Windows Forms and WPF.

.NET 11 also adds device selection for `MAUI` and mobile projects. After picking a target framework, `dotnet watch` calls the `ComputeAvailableDevices` MSBuild target, auto-selects when there's a single device, and shows an interactive picker with search when there are several. The chosen device flows through to `dotnet build` and the launched `dotnet run` subprocess, including a re-restore when the device requires a `RuntimeIdentifier` not present in the original restore.

To pre-select a device from the command line, use:
```sh
dotnet watch --device <device-id>
```

The following long-standing `dotnet watch` issues are fixed:
- Automatic browser refresh works for static server-side rendered (SSR) pages in Blazor Web apps that use WebAssembly or Auto interactivity.
- The framework selection prompt no longer appears stuck due to two readers both calling `Console.ReadKey()`.
- `Ctrl+C` and `Ctrl+R` no longer surface a spurious `WebSocketException` or `ObjectDisposedException` when the WebSocket transport tears down.
- Hot Reload no longer deadlocks on iOS when `UIKitSynchronizationContext` is installed before the startup hook runs.

### `dotnet reference` Improvements
`dotnet reference add` and `dotnet reference remove` now fall back to the current directory when no --project is supplied, matching the long-standing behavior of `dotnet reference list`:
```sh
cd ClassLib2
dotnet reference add ../ClassLib1/ClassLib1.csproj   # now works without --project
dotnet reference remove ../ClassLib1/ClassLib1.csproj
```
Previously, these commands failed with `Could not find project or directory ''` when run from a directory that contained a project file.

`dotnet reference` now supports file-based apps. Use `dotnet reference add --file app.cs <project-path>` to add `#:project` directives directly to your file-based app, and `use dotnet reference list` and `dotnet reference remove` to manage those references.

### [Other CLI improvements]
- dotnet format now accepts --framework for multi-targeted projects.
- dotnet test in Microsoft Testing Platform (MTP) mode now supports --artifacts-path.
- dotnet tool exec and dnx no longer prompt for an extra approval when running tools.
- dotnet nuget <subcommand> --help now correctly forwards to the NuGet CLI's help output instead of falling back to generic help.
- dotnet publish no longer removes native DLLs on subsequent runs of single-file publish.
- dotnet new install --prerelease selects the latest available version, including prerelease versions, when a template package version isn't specified explicitly. An explicit package version, such as Contoso.Templates@2.0.0-preview.3, continues to select that exact version.
- Workload operations and global.json now detect versions written in the internal NuGet package format and report the corrected user-facing format instead of a package-not-found error.
- The Configuration environment variable now supplies the default value for the shared --configuration/-c CLI options across commands. An explicit command-line option still takes precedence, and empty or whitespace-only environment values are ignored.
- File-based property directives no longer permit : in the property name. Replace syntax such as #:property Foo:Bar=value with a valid MSBuild property name.
- Concurrent dotnet tool install, dotnet tool update, and dotnet tool uninstall operations no longer race with one another.

### [OpenTelemetry replaces Application Insights for CLI telemetry](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#opentelemetry-replaces-application-insights-for-cli-telemetry)
The `dotnet` CLI now uses OpenTelemetry (OTel) with Azure Monitor and OTLP exporters for its opt-in telemetry, replacing the previous `Microsoft.ApplicationInsights` dependency. The user-facing behavior is unchanged—the same telemetry is collected with the same opt-out via `DOTNET_CLI_TELEMETRY_OPTOUT`. The motivation is to make the CLI NativeAOT-friendly.

### [NativeAOT entry point for the dotnet CLI](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#nativeaot-entry-point-for-the-dotnet-cli)
To enable near-instant startup for common CLI invocations, .NET 11 now enables the NativeAOT-compiled `dotnet` CLI host by default. You can opt out by setting `DOTNET_CLI_ENABLEAOT=false`. The managed and NativeAOT parsers share one implementation, so the AOT path parses, validates, and renders `--help` for every command.

Commands that can run entirely without the managed runtime execute natively. Every other command transparently falls back to the managed CLI. The following commands are fully served from the AOT path:
- `dotnet --version`, `dotnet --info`, `dotnet --help`
- `dotnet <command> --help` for every built-in command
- `dotnet --cli-schema`
- `dotnet sln list`, `dotnet sln migrate`, `dotnet sln remove`

### [dotnet test improvements](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#dotnet-test-improvements)
.NET 11 adds several capabilities to dotnet test when running through Microsoft Testing Platform (MTP):
- --no-dependencies: Skips building project-to-project references, matching the existing dotnet build --no-dependencies behavior.
- DOTNET_TEST_RUNNER environment variable: Selects the test runner without requiring a global.json change. Set it to VSTest or Microsoft.Testing.Platform to override global.json for the current session.
- --use-current-runtime / --ucr: Targets the current runtime during restore and build, matching the option already available on dotnet build and dotnet publish.
- --test-modules exclusion patterns: Patterns starting with ! are now treated as excludes, and whitespace between semicolons is trimmed, making YAML-folded CI expressions work correctly.
- Per-assembly test counts: The summary line for multi-assembly runs now includes per-assembly counts.
- Terminal logger arguments: --tl, --terminallogger, and --tlp are now forwarded to MSBuild instead of being passed as test application arguments.
- Live display of in-flight tests: The progress area shows tests that are running, using a new TestInProgressMessages IPC event. The panel keeps per-assembly trimming for large parallel runs and is enabled only for interactive ANSI terminals.
- Two-stage Ctrl+C cancellation: The first press stops scheduling new test apps and shows a hint; the second press force-kills all child test processes.
- Protocol 1.1.0 output forwarding: When the test host supports protocol 1.1.0, stdout/stderr and IOutputDevice messages are streamed live through the terminal reporter instead of being shown only on failure.

### [dotnet test support for mobile app testing](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#dotnet-test-support-for-mobile-app-testing)
The Microsoft Testing Platform path for dotnet test supports test projects that target Android, iOS, macOS, and Mac Catalyst. For Android and iOS, it can select connected devices, emulators, or simulators. Use --device to select a device per target framework, or let dotnet test auto-select when only one is available.

The workloads include test project templates for Android (dotnet new androidtest), iOS (dotnet new iostest), macOS (dotnet new macostest), and Mac Catalyst (dotnet new maccatalysttest). They use MSTest by default, but you can configure another framework supported by Microsoft.Testing.Platform.

dotnet test -bl records device selection, deployment, and run-argument builds in one coherent binary log, and dotnet test reports the underlying MSBuild errors when deployment or run-argument discovery fails.

### [Container and tooling updates](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/sdk#container-and-tooling-updates)
- The SDK's built-in container publishing now supports building multi-architecture container images when using `Podman` as the container engine.
- Container publishing now prefers `platform-native local runtimes` when available: `wslc` on Windows, and `container` on macOS. `Docker` and `Podman` remain fallbacks
- Publishing the same application more than once could previously produce different container image digests, because timestamps, archive headers, and directory enumeration order varied between builds. Set `SOURCE_DATE_EPOCH` to a stable Unix timestamp so independent publishes of the same inputs produce the same digest
- Projects that use `Microsoft.TypeScript.MSBuild` in Razor Class Libraries now properly integrate TypeScript compilation outputs with ASP.NET Core Static Web Assets.