// 📌 In TypeScript, using 'const' for variables that shouldn’t change is a good default.

// Multable example - BAD❌ for PREDICTABILITY
const numbersbad = [1, 2, 3];
numbersbad.push(4); // changes the original array
console.log(numbersbad, `\n`); // [1, 2, 3, 4]

// Immutable example - Safer✅
const numbers = [1, 2, 3];
const newNumbers = [...numbers, 4]; // creates a new array
console.log(numbers); // [1, 2, 3]
console.log(newNumbers); // [1, 2, 3, 4]

// Pure Functions
// A function is pure if it always returns the same output for the same inputs
// and It has no side effects:
// (doesn’t modify variables outside itself, doesn’t write to files, doesn’t change global state).

// Impure function  (❌):

let counter = 0;

function increment() {
	counter++;
	return counter;
}

// Pure function    (✅):

function add(a: number, b: number): number {
	return a + b;
}

console.log(``);
console.log(increment());
console.log(add(13, 14));
