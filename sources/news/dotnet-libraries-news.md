# [Libraries News](https://learn.microsoft.com/en-nz/dotnet/core/whats-new/dotnet-11/libraries)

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

