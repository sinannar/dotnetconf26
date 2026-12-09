---
title: 'Labeled `break` and `continue`'
summary: '`break` and `continue` can name a label on an enclosing loop or switch, replacing flags and `goto` in nested loops.'
category: Control flow
published: 2026-12-06
draft: false
featured: true
tags:
  - C# 15
  - language
  - Control flow
sourceRefs:
  - sources/news/csharp15-news.md#L159-L181@sha256:007edf72868f6781cb346223531b33d67e41dbd60fcd345615a222420311aa84
links:
  - label: What's new in C# 15
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15
  - label: Labeled break and continue
    url: https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#labeled-break-and-continue
reveals:
  - Starting with C# 15, `break` and `continue` statements can name a label on an enclosing construct.
  - Use a labeled `break` to exit an enclosing loop or `switch` statement.
  - Use a labeled `continue` to start the next iteration of an enclosing loop.
  - They replace workarounds such as a Boolean flag set in an inner loop and checked at each outer level, or a `goto` that jumps past the loops.
  - Place the label directly on the loop or `switch` statement it identifies.
  - Without a label, `break` and `continue` keep their original behavior and target the innermost applicable statement.
speakerNotes:
  talkingPoints:
    - 'The sample scans a grid: continue outer skips a blocked row and break outer stops at the goal.'
    - Naming the target loop removes bookkeeping and makes the control flow easier to read.
  technicalDetails:
    - The label sits directly on the for statement it identifies.
  transition: That completes the C# 15 section; Aspire 17 comes next.
---

## Labeled break and continue

Starting with C# 15, `break` and `continue` statements can name a label on an enclosing construct. Use a labeled `break` to exit an enclosing loop or `switch` statement. Use a labeled `continue` to start the next iteration of an enclosing loop.

Labeled `break` and `continue` replace the workarounds you'd otherwise use to steer control flow through nested loops, such as a Boolean flag that you set in an inner loop and then check at each outer level, or a `goto` that jumps past the loops. Naming the target loop directly on the jump statement removes that bookkeeping and makes the intended control flow easier to read.

```csharp
outer: for (int row = 0; row < grid.Height; row++)
{
    for (int column = 0; column < grid.Width; column++)
    {
        if (grid[row, column].IsBlocked)
        {
            continue outer;
        }

        if (grid[row, column].IsGoal)
        {
            break outer;
        }
    }
}
```
Place the label directly on the loop or `switch` statement it identifies. Without a label, `break` and `continue` keep their original behavior and target the innermost applicable statement.
