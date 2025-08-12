
//Basic function return type string
function greet(name: string): string {
    return `Hello, ${name}!\n`;
}

console.log(greet("Goku"));


//Basic function return type number and multiple parameters
function add(a: number, b: number): number {
    return a + b;
}

console.log(add(5, 7),`\n`);

//Basic function with optional parameters '?'
function welcome(name: string, greeting?: string): string {
    return `${greeting || "Hello"}, ${name}!\n`;
}

console.log(welcome("Stark"))
console.log(welcome("Stark", "Boeeeenas"))


// Arrow Functions (shorter syntax)

const multiply = (x: number, y: number): number => {
    return x * y;
}

console.log(multiply(3, 4));
