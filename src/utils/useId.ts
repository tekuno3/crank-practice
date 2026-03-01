let counter = 0;

export function useId() {
  const prefix = "c";

  return `:${prefix}${counter++}:`;
}
