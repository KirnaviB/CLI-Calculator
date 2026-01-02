const operation = process.argv[2];
const num1 = Number(process.argv[3]);
const num2 = Number(process.argv[4]);

if (!operation || isNaN(num1) || isNaN(num2)) {
    console.log("Error: Please enter valid inputs");
    process.exit(1);
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        console.log("Error: Division by zero is not allowed");
        process.exit(1);
    }
    return a / b;
}

let result;

switch (operation) {
    case "add":
        result = add(num1, num2);
        break;

    case "subtract":
        result = subtract(num1, num2);
        break;

    case "multiply":
        result = multiply(num1, num2);
        break;

    case "divide":
        result = divide(num1, num2);
        break;

    default:
        console.log("Error: Invalid operation");
        console.log("Use: add, subtract, multiply, divide");
        process.exit(1);
}

console.log(`Result: ${result}`);
