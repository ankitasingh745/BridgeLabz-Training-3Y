// Q10 - The Final Delivery: Async Pipeline Debugger

// Creates a step: after a random 1-2 s delay, it succeeds or fails (~15% failure).
// setTimeout is non-blocking, so while a step "waits" the event loop stays free.
function createStep(stepName, successMessage) {
  return function () {
    return new Promise((resolve, reject) => {
      const delay = 1000 + Math.random() * 1000;
      setTimeout(() => {
        if (Math.random() < 0.15) {
          reject(new Error(`${stepName} failed`));
        } else {
          resolve(successMessage);
        }
      }, delay);
    });
  };
}

const takeOrder = createStep("takeOrder", "Order taken");
const prepare = createStep("prepare", "Food prepared");
const pack = createStep("pack", "Package ready");
const dispatch = createStep("dispatch", "Out for delivery");
const deliver = createStep("deliver", "Delivery completed!");

async function runPipeline() {
  try {
    console.log("Start Pipeline");

    // `await` pauses ONLY this function; other code can still run meanwhile.
    // Steps run one after another because each depends on the previous one.
    console.log(`Step 1: ${await takeOrder()}`);
    console.log(`Step 2: ${await prepare()}`);
    console.log(`Step 3: ${await pack()}`);
    console.log(`Step 4: ${await dispatch()}`);
    console.log(await deliver());
  } catch (error) {
    // A rejected promise throws at its `await`, jumping straight here,
    // so all remaining steps are skipped.
    console.log("Pipeline failed!");
    console.error(`Reason: ${error.message}`);
  }
}

runPipeline();
