import { describe, expect, it } from "vitest";
import { solutionTwo } from "../app";

describe("APP.TS TEST", () => {
  it("hasDuplicate nums", () => {
    const testCases = [
      { input: [1, 2, 3, 4], expected: false, desc: "بدون تکراری" },
      { input: [1, 2, 3, 1], expected: true, desc: "شامل تکراری" },
      { input: [], expected: false, desc: "آرایه خالی" },
      { input: [1, 1, 1, 1], expected: true, desc: "همه عناصر یکسان" },
      {
        input: [0, -1, -2, 0],
        expected: true,
        desc: "شامل اعداد منفی و صفر تکراری",
      },
    ];
    it.each(testCases)("HasDuplicate $desc", ({ input, expected }) => {
      const result = solutionTwo.hasDuplicate(input);
      expect(result).toBe(expected);
    });
  });
});
