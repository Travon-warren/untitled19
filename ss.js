/*
WEB U1B1 + U1B2 Practice
Strings + Numbers (NO functions)
*/

console.log("\n=== PART A: Variables + typeof ===\n");

// PART A
const firstName = "Alex";
const lastName = "Rivera";
const gradeLevel = 10;

console.log(`firstName: ${firstName} | type: ${typeof firstName}`);
console.log(`lastName: ${lastName} | type: ${typeof lastName}`);
console.log(`gradeLevel: ${gradeLevel} | type: ${typeof gradeLevel}`);


console.log("\n=== PART B: Building strings ===\n");

// PART B
const fullName = firstName + " " + lastName;
const username = (firstName[0] + lastName).toLowerCase();

console.log("fullName:", fullName);
console.log("username:", username);


console.log("\n=== PART C: String skills ===\n");

// PART C
console.log("Length of fullName:", fullName.length);
console.log("fullName in ALL CAPS:", fullName.toUpperCase());
console.log("Last character of fullName:", fullName[fullName.length - 1]);
console.log("Includes space:", fullName.includes(" "));
console.log("Hyphenated fullName:", fullName.replace(" ", "-"));


console.log("\n=== PART D: Numbers + math ===\n");

// PART D
const pencilsSold = 20;
const pencilPrice = 0.25;
const notebooksSold = 8;
const notebookPrice = 1.5;

const subtotal = (pencilsSold * pencilPrice) + (notebooksSold * notebookPrice);
const taxRate = 0.07;
const taxAmount = subtotal * taxRate;
const total = subtotal + taxAmount;

console.log("Subtotal: $" + subtotal.toFixed(2));
console.log("Tax Amount: $" + taxAmount.toFixed(2));
console.log("Total: $" + total.toFixed(2));


console.log("\n=== PART E: Converting strings to numbers ===\n");

// PART E
const inputA = "12";
const inputB = "5.5";

const numA = Number(inputA);
const numB = Number(inputB);

console.log("numA + numB =", numA + numB);
console.log("inputA + inputB =", inputA + inputB);
console.log("typeof inputA:", typeof inputA);
console.log("typeof numA:", typeof numA);

// Stretch
console.log("Rounded numB:", Math.round(numB));
console.log("Math.floor(numB):", Math.floor(numB));
console.log("Math.ceil(numB):", Math.ceil(numB));
