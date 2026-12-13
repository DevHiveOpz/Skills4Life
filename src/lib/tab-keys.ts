// Arrow keys, Home and End move between tabs. Returns the new position, or
// undefined when another key was pressed.
export function tabAfterKey(key: string, current: number, count: number) {
  switch (key) {
    case "ArrowRight":
      return (current + 1) % count;
    case "ArrowLeft":
      return (current - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
  }
}
