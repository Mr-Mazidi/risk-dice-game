import { describe, it, expect } from "vitest";
import { createInitialState } from "./reducer";
import { isGameState } from "./validate";

describe("isGameState", () => {
  it("accepts a valid state", () => {
    expect(isGameState(createInitialState())).toBe(true);
  });

  it("accepts a state that went through JSON", () => {
    const copy: unknown = JSON.parse(JSON.stringify(createInitialState(50)));
    expect(isGameState(copy)).toBe(true);
  });

  it("rejects non-objects", () => {
    expect(isGameState(null)).toBe(false);
    expect(isGameState("state")).toBe(false);
    expect(isGameState(42)).toBe(false);
  });

  it("rejects negative or fractional scores", () => {
    expect(isGameState({ ...createInitialState(), scores: [-1, 0] })).toBe(false);
    expect(isGameState({ ...createInitialState(), scores: [1.5, 0] })).toBe(false);
  });

  it("rejects a dice value outside 1-6", () => {
    expect(isGameState({ ...createInitialState(), dice: 7 })).toBe(false);
    expect(isGameState({ ...createInitialState(), dice: 0 })).toBe(false);
  });

  it("rejects an invalid active player", () => {
    expect(isGameState({ ...createInitialState(), active: 2 })).toBe(false);
  });

  it("rejects a missing or non-positive target", () => {
    expect(isGameState({ ...createInitialState(), target: 0 })).toBe(false);
    const { target, ...withoutTarget } = createInitialState();
    void target;
    expect(isGameState(withoutTarget)).toBe(false);
  });
});
