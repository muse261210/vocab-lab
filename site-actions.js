import { wordSet } from "./vocab-data.js";
export const registerActions = (actions) => {
  actions.register({
    name: "get_word_set",
    description: "Get a vocabulary set for a CEFR level (A2, B1 or B2) from Vocab Lab's public word lists.",
    effect: "read",
    inputSchema: { type: "object", properties: { request: { type: "string" } }, additionalProperties: false },
    execute: (args = {}) => wordSet(args.request || ""),
  });
};
