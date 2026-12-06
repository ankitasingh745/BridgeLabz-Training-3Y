// Q2 - applyOperation(numbers, operation) with callbacks

// Applies the callback `operation` to every number and returns a new array
function applyOperation(numbers, operation) {
  const result = [];
  for (const number of numbers) {
    result.push(operation(number)); // callback decides what happens to each number
  }
  return result;
}

const numbers = [1, 2, 3, 4];

// Callback 1: double a number
const double = (num) => num * 2;

// Callback 2: square a number
const square = (num) => num * num;

console.log("Original:", numbers);
console.log("Doubled :", applyOperation(numbers, double)); // [2, 4, 6, 8]
console.log("Squared :", applyOperation(numbers, square)); // [1, 4, 9, 16]
