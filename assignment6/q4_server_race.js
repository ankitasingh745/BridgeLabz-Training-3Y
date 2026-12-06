// Q4 - DevOps Delay: Async Timeout Race

// Creates a server that responds after `ms` milliseconds, with a 15% random failure chance
function deployServer(name, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error(`${name} failed to respond`));
      } else {
        resolve(`${name} responded`);
      }
    }, ms);
  });
}

// Fresh promises per combinator so each one runs independently
const allPromise = Promise.all([
  deployServer("Server A", 2000),
  deployServer("Server B", 3000),
]);

const racePromise = Promise.race([
  deployServer("Server A", 2000),
  deployServer("Server B", 3000),
]);

// Promise.all: resolves only when ALL succeed, rejects as soon as ONE fails
allPromise
  .then((results) => {
    console.log("Deployment completed for all servers");
    console.log(results);
  })
  .catch((error) => console.error("Promise.all error:", error.message));

// Promise.race: settles with whichever promise settles FIRST
racePromise
  .then((winner) => console.log("Fastest response:", winner))
  .catch((error) => console.error("Promise.race error:", error.message));
