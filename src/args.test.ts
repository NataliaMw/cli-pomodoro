import { test } from "node:test";
import assert from "node:assert/strict";
import { parseArgs } from "./args.ts";

test("defaults to 25 / 5 / 4", () => {
  assert.deepEqual(parseArgs([]), {
    kind: "run",
    config: { work: 25, break: 5, rounds: 4 },
  });
});

test("reads every flag", () => {
  assert.deepEqual(parseArgs(["--work", "50", "--break", "10", "--rounds", "3"]), {
    kind: "run",
    config: { work: 50, break: 10, rounds: 3 },
  });
});

test("accepts fractions of a minute for work and break", () => {
  const parsed = parseArgs(["--work", "0.5"]);
  assert.equal(parsed.kind === "run" && parsed.config.work, 0.5);
});

test("help wins", () => {
  assert.deepEqual(parseArgs(["--work", "1", "-h"]), { kind: "help" });
});

test("bad input is an error, not NaN", () => {
  for (const args of [
    ["--work", "abc"],
    ["--work"],
    ["--break", "0"],
    ["--rounds", "-2"],
    ["--rounds", "1.5"],
    ["--wrok", "5"],
  ]) {
    assert.equal(parseArgs(args).kind, "error", args.join(" "));
  }
});
