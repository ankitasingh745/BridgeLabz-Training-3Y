// Q8 - Order Processing Flow: Async Retry Mechanism

const MAX_ATTEMPTS = 3;

// Fails 50% of the time
function submitOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) {
        resolve("Order submitted");
      } else {
        reject(new Error("Network error"));
      }
    }, 500);
  });
}

// Retries up to 3 times using a loop + await
async function processOrder() {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      await submitOrder();
      console.log(`Attempt ${attempt}: Success`);
      return "Order processed"; // stop retrying on success
    } catch (error) {
      console.log(`Attempt ${attempt}: Failed`);
    }
  }
  // Loop finished without returning: every attempt failed
  throw new Error("Order could not be processed");
}

// Handle the final failure gracefully
(async () => {
  try {
    const result = await processOrder();
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
})();
