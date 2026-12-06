// Q1 - The Startup Morning: Async Coffee Maker (Promise chaining)

// Helper: random delay between 1000 and 2000 ms
const randomDelay = () => 1000 + Math.random() * 1000;

// Helper: simulate a random failure (20% chance) for a given step
const maybeFail = (stepName) => {
  if (Math.random() < 0.2) {
    throw new Error(`${stepName} failed!`);
  }
};

// Step 1: boil water
function boilWater() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        maybeFail("Boiling water");
        console.log("Step 1: Water boiled");
        resolve("boiled water");
      } catch (err) {
        reject(err);
      }
    }, randomDelay());
  });
}

// Step 2: brew coffee using the boiled water
function brewCoffee(water) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        maybeFail("Brewing coffee");
        console.log(`Step 2: Coffee brewed using ${water}`);
        resolve("brewed coffee");
      } catch (err) {
        reject(err);
      }
    }, randomDelay());
  });
}

// Step 3: pour the coffee into a cup
function pourIntoCup(coffee) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        maybeFail("Pouring coffee");
        console.log(`Step 3: ${coffee} poured into cup`);
        resolve("cup of coffee");
      } catch (err) {
        reject(err);
      }
    }, randomDelay());
  });
}

// Chain the steps: each .then() receives the previous step's result
boilWater()
  .then((water) => brewCoffee(water))
  .then((coffee) => pourIntoCup(coffee))
  .then(() => console.log("Coffee ready for the team!"))
  .catch((error) => console.error("Coffee process failed:", error.message));
