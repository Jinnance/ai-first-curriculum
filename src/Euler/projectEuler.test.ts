import { test, expect } from "bun:test";
import { sumEvenFibonacci } from "./projectEuler";

test("sum of even Fibonacci numbers below 10 is 10", () => {
  expect(sumEvenFibonacci(10)).toBe(10);
});

test("sum of even Fibonacci numbers below 100 is 44", () => {
  expect(sumEvenFibonacci(100)).toBe(44);
});
