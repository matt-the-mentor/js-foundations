# Problem 5: Debounce Function

Implement a debounce function that delays invoking a function until after a specified wait time has elapsed since the last time it was invoked.

This is a classic closure problem that's commonly used in real applications (e.g., search input handling, window resize events).

## Requirements

- `debounce(func, wait)` returns a new debounced function
- The debounced function delays calling `func` until `wait` milliseconds have passed without it being called again
- If the debounced function is called multiple times within the wait period, only the last call should execute after the wait time

## Examples

```javascript
let counter = 0;
const increment = () => counter++;
const debouncedIncrement = debounce(increment, 100);

debouncedIncrement(); // counter is still 0
debouncedIncrement(); // counter is still 0
debouncedIncrement(); // counter is still 0
// After 100ms, counter becomes 1 (only the last call executes)
```

## Testing

Run tests for this problem:
```bash
npm test -- problem-5
```
