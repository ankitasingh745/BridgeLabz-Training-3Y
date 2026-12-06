// Q3 - Bug Tracker: Callback to Promise Migration

// Original callback-based version (kept for reference)
function fetchBugs(callback) {
  setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
}

// Promise-based version. `simulateFailure` is a boolean that mimics an API error.
function getBugs(simulateFailure = false) {
  return new Promise((resolve, reject) => {
    // Reuse the old callback function and bridge it into a Promise
    fetchBugs((bugs) => {
      if (simulateFailure) {
        reject(new Error("API failure: could not fetch bugs"));
      } else {
        resolve(bugs);
      }
    });
  });
}

// Randomly decide whether the API "fails" this run
const shouldFail = Math.random() < 0.3;
console.log(`Simulating failure: ${shouldFail}`);

getBugs(shouldFail)
  .then((bugs) => {
    // Turn array into rows with an id for a neat table
    console.table(bugs.map((bug, index) => ({ ID: index + 1, Bug: bug })));
  })
  .catch((error) => console.error("Error:", error.message));
