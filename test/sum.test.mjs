import assert from "node:assert/strict";
import test from "node:test";

import { sum } from "../src/sum.mjs";

test("sum returns the sum of the numbers in the array", () => {
  assert.equal(sum([1, 2, 3]), 6);
});

test("sum returns the element for a one-element array", () => {
  assert.equal(sum([42]), 42);
});

test("sum handles negative and fractional numbers", () => {
  assert.equal(sum([-1.5, 2.5, -1]), 0);
});

test("sum returns 0 for an empty array", () => {
  assert.equal(sum([]), 0);
});

test("sum throws a TypeError for an element that is not a number", () => {
  assert.throws(() => sum([1, "two"]), TypeError);
});
