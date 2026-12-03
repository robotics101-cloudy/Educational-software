export type KeyErrors = Record<string, number>;

export type TypingMetrics = {
  wpm: number;
  accuracy: number;
  errors: number;
  correctChars: number;
};

export function calculateMetrics(correctChars: number, errors: number, durationSeconds: number): TypingMetrics {
  const minutes = Math.max(durationSeconds, 1) / 60;
  const total = correctChars + errors;
  return {
    wpm: Math.round((correctChars / 5 / minutes) * 10) / 10,
    accuracy: total === 0 ? 100 : Math.round((correctChars / total) * 1000) / 10,
    errors,
    correctChars,
  };
}

export function isLessonUnlocked(lessonIndex: number, completedAccuracy: number[], targetAccuracy: number): boolean {
  if (lessonIndex === 0) return true;
  return completedAccuracy.slice(0, lessonIndex).every((accuracy) => accuracy >= targetAccuracy);
}

export function normalizeKey(key: string): string {
  return key === " " ? "space" : key.toLowerCase();
}

export function fingerForKey(key: string): string {
  const shifted: Record<string, string> = { "!": "1", "@": "2", "#": "3", "$": "4", "%": "5", "^": "6", "&": "7", "*": "8", "(": "9", ")": "0", "_": "-", "+": "=", "{": "[", "}": "]", ":": ";", '"': "'", "<": ",", ">": ".", "?": "/" };
  const char = shifted[key] ?? key.toLowerCase();
  if ("qaz1".includes(char)) return "left-pinky";
  if ("wsx2".includes(char)) return "left-ring";
  if ("edc3".includes(char)) return "left-middle";
  if ("rfvtgb456".includes(char)) return "left-index";
  if ("yhnujm67".includes(char)) return "right-index";
  if ("ik,8".includes(char)) return "right-middle";
  if ("ol.9".includes(char)) return "right-ring";
  if ("p;/'0-=[]".includes(char)) return "right-pinky";
  return "thumb";
}