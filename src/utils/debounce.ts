export function debounce<T extends (...args: any[]) => void>(callback: T, delay: number) {
  let timeoutId: number | null = null;

  const debouncedCallback = (...args: Parameters<T>) => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    timeoutId = window.setTimeout(callback, delay, ...args);
  };

  return debouncedCallback;
}
