// Q7 - The Lazy Loader: Promise.allSettled()

function loadProfile() { return new Promise(r => setTimeout(() => r("Profile Loaded"), 2000)); }
function loadPosts() { return new Promise(r => setTimeout(() => r("Posts Loaded"), 1500)); }
function loadMessages() { return new Promise(r => setTimeout(() => r("Messages Loaded"), 1000)); }

// Wrap a loader so it rejects instead of resolving
const failing = (loader, name) => () =>
  loader().then(() => { throw new Error(`${name} failed to load`); });

async function loadDashboard() {
  const startTime = Date.now();

  const modules = [
    { name: "Profile", loader: loadProfile },
    { name: "Posts", loader: loadPosts },
    { name: "Messages", loader: loadMessages },
  ];

  // Randomly pick ONE module to reject
  const failIndex = Math.floor(Math.random() * modules.length);
  modules[failIndex].loader = failing(modules[failIndex].loader, modules[failIndex].name);

  // allSettled waits for every promise and never rejects itself
  const results = await Promise.allSettled(modules.map((m) => m.loader()));

  results.forEach((result, index) => {
    const { name } = modules[index];
    if (result.status === "fulfilled") {
      console.log(`✔ ${name}: ${result.value}`);
    } else {
      console.log(`✖ ${name}: ${result.reason.message}`);
    }
  });

  const totalTime = Date.now() - startTime;
  console.log(`Total time taken: ${totalTime} ms`); // ~2000 ms: the slowest module
}

loadDashboard();
