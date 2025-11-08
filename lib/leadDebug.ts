export const LEAD_DEBUG = true; // set to false to disable logs and highlights
export function dlog(...args: any[]) {
  if (LEAD_DEBUG) console.log("[lead]", ...args);
}