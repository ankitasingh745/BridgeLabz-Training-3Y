// Q5 - Frontend Rush: Avoiding Callback Hell

// ---------- Part 1: nested callbacks (callback hell) ----------
function stage(name, callback) {
  setTimeout(() => {
    console.log(`[callbacks] ${name}`);
    callback();
  }, 1000);
}

function runWithCallbacks(done) {
  stage("design", () => {
    stage("build", () => {
      stage("test", () => {
        stage("deploy", () => {
          stage("celebrate", () => {
            done(); // the pyramid keeps growing with every stage
          });
        });
      });
    });
  });
}

// ---------- Part 2: async/await ----------
// Each stage returns a Promise that resolves after 1 second
const stagePromise = (name) =>
  new Promise((resolve) => {
    setTimeout(() => {
      console.log(`[async/await] ${name}`);
      resolve();
    }, 1000);
  });

async function runWithAsyncAwait() {
  try {
    await stagePromise("design");
    await stagePromise("build");
    await stagePromise("test");
    await stagePromise("deploy");
    await stagePromise("celebrate");
    console.log("[async/await] Pipeline finished");
  } catch (error) {
    console.error("Pipeline error:", error);
  }
}

/*
  Why async/await is more readable:
  - Code is FLAT and reads top to bottom like synchronous code; no pyramid of nesting.
  - Execution order matches the order the lines are written.
  - Error handling is one try/catch instead of checking errors in every callback.
  - Adding, removing or reordering a stage is a one-line change.
*/

// Run callbacks first, then async/await after they finish
runWithCallbacks(() => {
  console.log("[callbacks] Pipeline finished\n");
  runWithAsyncAwait();
});
