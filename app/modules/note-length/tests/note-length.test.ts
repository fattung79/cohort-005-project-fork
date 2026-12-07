import { describe, it, expect } from "vitest";
import { measureNote } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("measureNote", () => {
  it("reports the limit of 2,000 characters", () => {
    expect(measureNote("").max).toBe(2000);
    expect(MAX_NOTE_LENGTH).toBe(2000);
  });

  it("counts an empty draft as zero", () => {
    expect(measureNote("")).toEqual({ count: 0, max: 2000, tooLong: false });
  });

  it("counts the characters of a draft", () => {
    expect(measureNote("hello").count).toBe(5);
  });

  it("ignores leading and trailing whitespace, as the save action does", () => {
    expect(measureNote("  hi \n").count).toBe(2);
  });

  it("is not too long at exactly the limit", () => {
    expect(measureNote("a".repeat(2000))).toEqual({
      count: 2000,
      max: 2000,
      tooLong: false,
    });
  });

  it("is too long one character over the limit", () => {
    expect(measureNote("a".repeat(2001))).toEqual({
      count: 2001,
      max: 2000,
      tooLong: true,
    });
  });

  it("is not too long when only surrounding whitespace pushes it over", () => {
    expect(measureNote(` ${"a".repeat(2000)} `).tooLong).toBe(false);
  });
});
