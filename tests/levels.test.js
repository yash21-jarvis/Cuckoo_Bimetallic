import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS, verifySolvable } from "../js/levels.js";

test("all five levels are solvable data configurations",()=>{
  assert.equal(LEVELS.length,5);
  LEVELS.forEach(level=>assert.equal(verifySolvable(level),true));
});
