import { describe, expect, it } from "vitest";
import { ACTIONS, CYCLE_FOCUS, LEARNING_TAKEAWAYS } from "../game/content";
import { SOURCES, getSource } from "./sources";

// The science notes are the teaching core of the game. These tests guard the
// registry so a note can never point at a missing source, and a source can
// never lose the claim and limitation pair that keeps it honest.
describe("science source registry", () => {
  it("gives every source a unique id", () => {
    const ids = SOURCES.map((source) => source.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps a claim and a limitation beside every source", () => {
    for (const source of SOURCES) {
      expect(source.title.trim(), source.id).not.toBe("");
      expect(source.organization.trim(), source.id).not.toBe("");
      expect(source.usedFor.trim(), source.id).not.toBe("");
      expect(source.claim.trim(), source.id).not.toBe("");
      expect(source.limitation.trim(), source.id).not.toBe("");
      expect(source.accessedOn, source.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("links every source over HTTPS", () => {
    for (const source of SOURCES) {
      expect(source.url.startsWith("https://"), source.id).toBe(true);
      expect(() => new URL(source.url), source.id).not.toThrow();
    }
  });

  it("resolves every source id referenced by game content", () => {
    const referenced = [
      ...ACTIONS.map((action) => action.science.sourceId),
      ...CYCLE_FOCUS.map((focus) => focus.note.sourceId),
      ...LEARNING_TAKEAWAYS.map((note) => note.sourceId),
    ].filter((id): id is string => typeof id === "string");

    expect(referenced.length).toBeGreaterThan(0);
    for (const id of referenced) {
      expect(getSource(id), id).toBeDefined();
    }
  });

  it("returns undefined for an unknown source id", () => {
    expect(getSource("not-a-real-source")).toBeUndefined();
  });
});
