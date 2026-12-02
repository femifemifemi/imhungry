import { describe, expect, it } from "vitest";
import { buildRequest, canSend, nextChipState } from "./request";

describe("nextChipState", () => {
  it("cycles neutral -> craving -> nope -> neutral", () => {
    expect(nextChipState("neutral")).toBe("craving");
    expect(nextChipState("craving")).toBe("nope");
    expect(nextChipState("nope")).toBe("neutral");
  });
});

describe("canSend", () => {
  it("allows sending with no mood when not a surprise", () => {
    expect(canSend(null, false)).toBe(true);
  });
  it("blocks Surprise me without a mood", () => {
    expect(canSend(null, true)).toBe(false);
  });
  it("allows Surprise me with a mood", () => {
    expect(canSend("heavy", true)).toBe(true);
  });
});

describe("buildRequest", () => {
  it("splits chips into cravings and nopes and drops neutral ones", () => {
    const req = buildRequest(
      "light",
      { Thai: "craving", Italian: "nope", Korean: "neutral" },
      false,
    );
    expect(req).toEqual({
      mood: "light",
      cravings: ["Thai"],
      nopes: ["Italian"],
      surpriseMe: false,
    });
  });
});
