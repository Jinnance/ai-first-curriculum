export function sumEvenFibonacci(limit: number): number {
	let a = 1;
	let b = 2;
	let sum = 0;

	while (a <= limit) {
		if (a % 2 === 0) {
			sum += a;
		}
		const next = a + b;
		a = b;
		b = next;
	}

	return sum;
}

console.log(sumEvenFibonacci(4000000));
