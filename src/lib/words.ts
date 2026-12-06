const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** "Seven" for 7, so headings stay right when the data changes. Falls back to digits past ten. */
export function countWord(n: number) {
  return WORDS[n] ?? String(n);
}
