// src/data/chapters.js
// Add chapters for any id you want.
// time is in seconds.

export const CHAPTERS = {
  // example
  s1: [
    { time: 0, label: "Intro" },
    { time: 20, label: "Main Part" },
    { time: 60, label: "Best Moment" },
  ],
  // add more like:
  // m9: [{ time: 0, label: "Start" }, { time: 45, label: "Highlight" }],
};

export function getChapters(id) {
  return CHAPTERS[id] || [];
}
