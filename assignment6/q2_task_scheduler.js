// Q2 - Task Scheduler: Micro vs Macro Challenge

console.log("Start");                                   // 1. synchronous

setTimeout(() => {
  console.log("setTimeout callback (macrotask)");       // 5. macrotask queue
}, 0);

Promise.resolve().then(() => {
  console.log("Promise.then callback (microtask)");     // 4. microtask queue
});

console.log("Synchronous log");                         // 2. synchronous

console.log("End");                                     // 3. synchronous

/*
  Output order:
    Start
    Synchronous log
    End
    Promise.then callback (microtask)
    setTimeout callback (macrotask)

  WHY microtasks run before macrotasks:
  1. The call stack runs all synchronous code first (Start, Synchronous log, End).
  2. When the stack is empty, the event loop drains the ENTIRE microtask queue
     (Promise callbacks, queueMicrotask) before doing anything else.
  3. Only then does it take ONE task from the macrotask queue (setTimeout,
     setInterval, I/O), and after each macrotask it drains microtasks again.
  So even a setTimeout of 0 ms waits behind every pending microtask.
*/
