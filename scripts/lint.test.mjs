import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

test("lint configuration includes Node scripts", () => {
  const config = fs.readFileSync(path.join(process.cwd(), "eslint.config.mjs"), "utf8");

  assert.doesNotMatch(config, /scripts\/\*\*/);
});

test("the project has a clean lint baseline", () => {
  assert.doesNotThrow(() => {
    const command = process.platform === "win32" ? "cmd.exe" : "npm";
    const args = process.platform === "win32" ? ["/d", "/s", "/c", "npm run lint"] : ["run", "lint"];
    execFileSync(command, args, { cwd: process.cwd(), encoding: "utf8" });
  });
});
