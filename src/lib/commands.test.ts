import { describe, expect, it } from "vitest";
import { pathForPrompt, runCommand } from "./commands";

describe("terminal commands", () => {
  it("cd projects navigates to the projects page", () => {
    expect(runCommand("cd projects")).toEqual({ kind: "navigate", to: "/projects" });
  });

  it("typing a page name navigates to it", () => {
    expect(runCommand("contact")).toEqual({ kind: "navigate", to: "/contact" });
  });

  it("cd with no argument goes home", () => {
    expect(runCommand("cd")).toEqual({ kind: "navigate", to: "/" });
  });

  it("unknown commands report command not found", () => {
    const r = runCommand("rm -rf /");
    expect(r.kind).toBe("output");
    if (r.kind === "output") expect(r.lines[0]?.text).toContain("command not found: rm");
  });

  it("clear clears the screen", () => {
    expect(runCommand("clear")).toEqual({ kind: "clear" });
  });

  it("prompt path mirrors the page", () => {
    expect(pathForPrompt("/")).toBe("~");
    expect(pathForPrompt("/about")).toBe("~/about");
  });
});
