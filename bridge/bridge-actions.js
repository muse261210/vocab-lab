// Reads Vocab Lab shares with other agent sites through its action bridge.
// Returns only facts the public page shows, so callerOrigins is "*".
import { wordSet } from "../vocab-data.js";

export const registerActions = (actions) => {
  actions.register({
    name: "get_word_set",
    description: "Get a vocabulary set for a CEFR level (A2, B1 or B2) from Vocab Lab's public word lists. Pass the level in the request text.",
    effect: "read",
    availability: "bridge",
    callerOrigins: ["*"],
    inputSchema: { type: "object", properties: { request: { type: "string" } }, additionalProperties: false },
    execute: (args = {}) => wordSet(args.request || ""),
  });
};
