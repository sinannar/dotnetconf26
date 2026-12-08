# [What's new in C# 15](https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15)
C# 15 is the default language version for projects that target net11.0 in the .NET 11 SDK. Only the memory safety preview feature requires `<LangVersion>preview</LangVersion>`.

## [Collection expression arguments](https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#collection-expression-arguments)
Use a `with(...)` element as the first element in a collection expression to pass arguments to the underlying collection's constructor or factory method. This feature enables you to specify capacity, comparers, or other constructor parameters directly within the collection expression syntax.

The following example shows how to pass a capacity argument to a `List<T>` constructor and a comparer to a `HashSet<T>`:
```csharp
string[] values = ["one", "two", "three"];

// Pass capacity argument to List<T> constructor
List<string> names = [with(capacity: values.Length * 2), .. values];

// Pass comparer argument to HashSet<T> constructor
HashSet<string> set = [with(StringComparer.OrdinalIgnoreCase), "Hello", "HELLO", "hello"];
// set contains only one element because all strings are equal with OrdinalIgnoreCase
```

### [Constructor arguments](https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/operators/collection-expressions#collection-expression-arguments)
```csharp
public void CollectionArgumentsExamples()
{
    string[] values = ["one", "two", "three"];

    // Pass capacity argument to List<T> constructor
    List<string> names = [with(capacity: values.Length * 2), .. values];

    // Pass comparer argument to HashSet<T> constructor
    HashSet<string> set = [with(StringComparer.OrdinalIgnoreCase), "Hello", "HELLO", "hello"];
    // set contains only one element because all strings are equal with OrdinalIgnoreCase

    // Pass capacity to IList<T> (uses List<T> constructor)
    IList<int> numbers = [with(capacity: 100), 1, 2, 3];
}
```

```csharp
public class NamedValues(string name) : List<int>
{
    public string Name { get; } = name;
}

NamedValues readings = [with("temperature"), 18, 21, 24];
Console.WriteLine($"{readings.Name}: {string.Join(", ", readings)}");
// output: temperature: 18, 21, 24
```

### [Collection builder arguments](https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/operators/collection-expressions#collection-builder-arguments)
```csharp
internal static class MySetBuilder
{
    internal static MySet<T> Create<T>(ReadOnlySpan<T> items) => new MySet<T>(items);
    internal static MySet<T> Create<T>(IEqualityComparer<T> comparer, ReadOnlySpan<T> items) => 
        new MySet<T>(items, comparer);
}

public void CollectionBuilderArgumentsExample()
{
    // Pass comparer to a type with CollectionBuilder attribute
    // The comparer argument is passed before the ReadOnlySpan<T> parameter
    MySet<string> mySet = [with(StringComparer.OrdinalIgnoreCase), "A", "a", "B"];
    // mySet contains only two elements: "A" and "B"
}
```


## [Union types](https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#union-types)
C# 15 introduces union types, which represent a value that can be one of several case types. Declare a union with the union keyword:
```csharp
public record class Cat(string Name);
public record class Dog(string Name);
public record class Bird(string Name);

public union Pet(Cat, Dog, Bird);
```

Unions provide implicit conversions from each case type, and the compiler ensures switch expressions are exhaustive across all case types:
```csharp
Pet pet = new Dog("Rex");

string name = pet switch
{
    Dog d => d.Name,
    Cat c => c.Name,
    Bird b => b.Name,
};
```

### [Union conversions](https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/builtin-types/union#union-conversions)
An implicit union conversion exists from each case type to the union type:
```csharp
static void BasicConversion()
{
    Pet pet = new Dog("Rex", "Labrador");
    Console.WriteLine(pet.Value); // output: Dog { Name = Rex, Breed = Labrador }

    Pet pet2 = new Cat("Whiskers");
    Console.WriteLine(pet2.Value); // output: Cat { Name = Whiskers }
}
```

### [Union pattern matching](https://learn.microsoft.com/en-nz/dotnet/csharp/language-reference/builtin-types/union#union-pattern-matching)
When you use a type or declaration pattern on a union expression, the pattern tests the union's contents, not the union instance. For example, a `Dog` pattern tests whether `Value` is a `Dog`:
```csharp
static void PatternMatching()
{
    Pet pet = new Dog("Rex", "Labrador");

    var name = pet switch
    {
        Dog d => d.Name,
        Cat c => c.Name,
        Bird b => b.Name,
    };
    Console.WriteLine(name); // output: Rex
}
```


## [Closed hierarchies](https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#closed-hierarchies)
Starting in C# 15, you can apply the `closed` modifier to a class to declare a `closed` hierarchy. A closed class can only be derived from within its declaring assembly, which fixes the set of direct descendants at compile time:
```csharp
public closed record class GateState;
public record class Closed : GateState;
public record class Open(float Percent) : GateState;
```

Because the compiler knows every direct descendant, a switch expression that handles each one is exhaustive and doesn't need a default arm:
```csharp
string Describe(GateState state) => state switch
{
    Closed => "closed",
    Open(var percent) => $"{percent}% open",
    // No warning: every direct descendant of 'GateState' is handled.
};
```

The `closed` modifier is a contextual keyword. A `closed` class is implicitly `abstract` and can't be combined with `sealed`, `static`, or an explicit `abstract` modifier. Derivation isn't transitive: a non-closed descendant of a closed class can still be derived from in other assemblies. To extend exhaustiveness checking down the hierarchy, mark intermediate descendants `closed` as well.

## [Extension indexers](https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#extension-indexers)
Starting with C# 15, you can declare indexers in an `extension` block. Extension indexers let you index into a receiver as though the indexer were declared on the receiver type. Because indexers are always instance members, an extension block that declares an indexer must provide a named receiver parameter.

The following example declares a get-only indexer on `IEnumerable<int>` that returns the element at a specified position:
```csharp
public static class SequenceIndexer
{
    extension(IEnumerable<int> sequence)
    {
        public int this[int index] => sequence.ElementAt(index);
    }
}
```
You index into the receiver as though the indexer were a member of the receiver type:
```csharp
IEnumerable<int> numbers = Enumerable.Range(1, 10);
int third = numbers[2];
```

## [Labeled break and continue](https://learn.microsoft.com/en-nz/dotnet/csharp/whats-new/csharp-15#labeled-break-and-continue)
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
