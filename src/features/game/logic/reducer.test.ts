import { describe, it, expect } from "vitest";
import { createInitialState, gameReducer } from "./reducer";

describe("gameReducer", () => {
  it("adds rolled value to current score", () => {
    const state = gameReducer(createInitialState(), { type: "ROLL", value: 4 });
    expect(state.current).toBe(4);
    expect(state.active).toBe(0);
  });

  it("rolling 1 resets current score and switches player", () => {
    let state = createInitialState();
    state = gameReducer(state, { type: "ROLL", value: 5 });
    state = gameReducer(state, { type: "ROLL", value: 1 });
    expect(state.current).toBe(0);
    expect(state.active).toBe(1);
    expect(state.scores).toEqual([0, 0]);
  });

  it("hold moves current score to total and switches player", () => {
    let state = createInitialState();
    state = gameReducer(state, { type: "ROLL", value: 6 });
    state = gameReducer(state, { type: "HOLD" });
    expect(state.scores).toEqual([6, 0]);
    expect(state.current).toBe(0);
    expect(state.active).toBe(1);
  });

  it("ignores hold when current score is 0", () => {
    const state = createInitialState();
    expect(gameReducer(state, { type: "HOLD" })).toBe(state);
  });

  it("declares winner when total reaches target", () => {
    let state = { ...createInitialState(10), scores: [8, 0] as [number, number] };
    state = gameReducer(state, { type: "ROLL", value: 3 });
    state = gameReducer(state, { type: "HOLD" });
    expect(state.winner).toBe(0);
    expect(state.scores[0]).toBe(11);
  });

  it("ignores actions after the game is won", () => {
    let state = { ...createInitialState(10), scores: [9, 0] as [number, number] };
    state = gameReducer(state, { type: "ROLL", value: 2 });
    state = gameReducer(state, { type: "HOLD" });
    const after = gameReducer(state, { type: "ROLL", value: 4 });
    expect(after).toBe(state);
  });

  it("NEW_GAME resets everything but keeps the target", () => {
    const state = gameReducer(createInitialState(50), { type: "NEW_GAME" });
    expect(state).toEqual(createInitialState(50));
  });
});
