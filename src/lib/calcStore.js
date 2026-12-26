import { useSyncExternalStore } from "react";

// The visitor's calculator numbers, kept in memory so the audit form can send
// them along. Only set once the visitor has moved a slider.
let value = null;
const subs = new Set();
export function setCalc(v) {
  value = v;
  subs.forEach((f) => f());
}
export function useCalc() {
  return useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => value, () => null);
}
