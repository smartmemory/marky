import { describe, expect, it } from "vitest";
import { usesCrlf } from "./PlainEditor";
import { isPlainTextFile } from "./links";

describe("usesCrlf", () => {
  it("is true only when every line break is CRLF", () => {
    expect(usesCrlf("a\r\nb\r\n")).toBe(true);
    expect(usesCrlf("a\nb\n")).toBe(false);
    expect(usesCrlf("a\r\nb\n")).toBe(false);
    expect(usesCrlf("no breaks")).toBe(false);
  });
});

describe("isPlainTextFile", () => {
  it("is true for .txt in any case and false for markdown", () => {
    expect(isPlainTextFile("/x/y.txt")).toBe(true);
    expect(isPlainTextFile("/x/Y.TXT")).toBe(true);
    expect(isPlainTextFile("/x/y.md")).toBe(false);
    expect(isPlainTextFile("/x/txt")).toBe(false);
  });
});
