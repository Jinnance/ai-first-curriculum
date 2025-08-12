import { expect, test } from "bun:test";
import { formatUser, isEven, square } from "./functions";

test("square of 5 should be 25", () => {
	expect(square(5)).toBe(25);
});

test("square of 0 should be 0", () => {
	expect(square(0)).toBe(0);
});

// isEven tests
test("10 should be even", () => {
	expect(isEven(10)).toBe(true);
});

test("7 should not be even", () => {
	expect(isEven(7)).toBe(false);
});

// formatUser tests
test("formats user correctly", () => {
	expect(formatUser("Eve", 22)).toBe("Eve is 22 years old.");
});
