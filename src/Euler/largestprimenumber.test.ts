import { test, expect } from "bun:test";
import { largestPrimeFactor } from "./largestprimenumber";

test("largest prime factor of 13195 is 29", () => {
  expect(largestPrimeFactor(13195)).toBe(29);
});

test("largest prime factor of 15 is 5", () => {
  expect(largestPrimeFactor(15)).toBe(5);
});
