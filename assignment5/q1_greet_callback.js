// Q1 - Callback: greetUser(name, callback)

// Callback function: runs AFTER the greeting
function showEndMessage() {
  console.log("Welcome to the course!");
}

// greetUser does its own work first, then "calls back" the function it received
function greetUser(name, callback) {
  console.log(`Hello ${name}`);   // Step 1: greeting
  callback();                     // Step 2: callback executes
}

// Pass the function itself (no parentheses!), otherwise it would run immediately
greetUser("Ankita", showEndMessage);

/*
  Flow: greetUser("Ankita", showEndMessage)
    -> prints "Hello Ankita"
    -> calls callback() which is showEndMessage
    -> prints "Welcome to the course!"
*/
