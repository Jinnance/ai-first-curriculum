// Immutable array append
export function addNumber(numbers: number[], newNumber: number): number[] {
	return [...numbers, newNumber]; // returns a new array
}

// Pure calculation
export function calculateTotal(prices: number[]): number {
	return prices.reduce((sum, price) => sum + price, 0);
}

// Testing them
console.log(addNumber([1, 2, 3], 4)); // [1, 2, 3, 4]
console.log(calculateTotal([5, 10, 15])); // 30
