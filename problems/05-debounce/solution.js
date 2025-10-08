/**
 * Creates a debounced function that delays invoking func until after
 * wait milliseconds have elapsed since the last time it was invoked.
 *
 * @param {Function} func - The function to debounce
 * @param {number} wait - The number of milliseconds to delay
 * @returns {Function} The debounced function
 *
 * Example:
 *   const log = () => console.log('Called!');
 *   const debouncedLog = debounce(log, 1000);
 *   debouncedLog(); // Won't execute immediately
 *   debouncedLog(); // Cancels previous, schedules new
 *   // After 1000ms of no calls, log executes once
 */
export function debounce(func, wait) {
  // Your code here
}
