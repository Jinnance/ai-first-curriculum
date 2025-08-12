export function square(n: number): number {
	return n * n;
}

export function isEven(n: number): boolean {
	return n % 2 === 0;
}

export function formatUser(name: string, age: number): string {
	return `${name} is ${age} years old.`;
}

// console.log(square(80));
// console.log(isEven(50));
// console.log(formatUser("Marcus", 21))
