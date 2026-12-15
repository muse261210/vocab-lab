// Vocab Lab public data: word sets by level. Shared by the page and the bridge.
export const WORD_SETS = {
  A2: ["usual — normal, happening often", "energy — strength to do things", "habit — something you do regularly", "improve — become better", "instead — in place of something else"],
  B1: ["benefit — an advantage", "focus — give attention to one thing", "routine — a regular way of doing things", "achieve — succeed in doing something", "confident — feeling sure about yourself"],
  B2: ["sustainable — able to continue for a long time", "perspective — a way of seeing something", "inevitable — certain to happen", "subtle — not obvious", "reinforce — make stronger"],
};
export function wordSet(request = "") {
  const level = ["A2", "B1", "B2"].find((l) => new RegExp(`\\b${l}\\b`, "i").test(request)) || "A2";
  return { site: "Vocab Lab", level, words: WORD_SETS[level], reviewRule: "Review yesterday's missed words first; a word counts as learned only on a correct first attempt." };
}
