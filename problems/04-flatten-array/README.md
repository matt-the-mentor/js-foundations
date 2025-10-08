# Problem 4: Flatten Nested Array

Write a function that takes a nested array and returns a flattened version. The array can be nested to any depth.

You must implement this recursively - do not use Array.flat() or iterative solutions.

## Examples

```js
flatten([1, [2, 3], 4]); // returns [1, 2, 3, 4]
flatten([1, [2, [3, 4]], 5]); // returns [1, 2, 3, 4, 5]
flatten([]); // returns []
flatten([1, 2, 3]); // returns [1, 2, 3]
flatten([[[[1]]]]); // returns [1]
```

## Testing

Run tests for this problem:

```bash
npm test -- problem-4
```
