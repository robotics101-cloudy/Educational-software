import { describe, expect, it } from "vitest";
import { calculateMetrics, fingerForKey, isLessonUnlocked } from "./typing";

describe("typing metrics", () => {
  it("calculates standard five-character WPM and accuracy", () => {
    expect(calculateMetrics(100, 5, 60)).toEqual({ wpm: 20, accuracy: 95.2, errors: 5, correctChars: 100 });
  });
  it("treats an untouched drill as perfectly accurate", () => {
    expect(calculateMetrics(0, 0, 0).accuracy).toBe(100);
  });
});

describe("course progression", () => {
  it("unlocks the next lesson only after the previous target is met", () => {
    expect(isLessonUnlocked(1, [94.9], 95)).toBe(false);
    expect(isLessonUnlocked(1, [95], 95)).toBe(true);
    expect(isLessonUnlocked(0, [], 95)).toBe(true);
  });
});

describe("finger guidance", () => {
  it("assigns the correct hand and finger to home-row keys", () => {
    expect(fingerForKey("a")).toBe("left-pinky");
    expect(fingerForKey("f")).toBe("left-index");
    expect(fingerForKey("j")).toBe("right-index");
    expect(fingerForKey(";")).toBe("right-pinky");
  });
});