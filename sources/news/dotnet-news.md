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

Without runtime-async—13 frames, state-machine infrastructure visible:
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

With runtime-async—5 frames, the real call chain:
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
- <string>Bounds check elimination:</strong> The just-in-time (JIT) compiler now eliminates bounds checks for the common pattern where an index plus a constant is compared against a length, such as `i + cns < len`. It also eliminates more redundant bounds checks for index-from-end access (for example, `values[^1]`). These improvements reduce redundant checks in tight loops and improve throughput for array and span operations.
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

#### Devirtualization improvements

#### Eliminating bounds checks after an empty-span guard

#### Redundant branch and test elimination

### WebAssembly improvements

