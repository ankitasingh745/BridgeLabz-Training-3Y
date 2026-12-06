// Q9 - Debugging the Event Loop

/*
  PREDICTED OUTPUT (written before running):
    Script start
    Script end
    Promise callback
    Timeout callback
*/

console.log("Script start");
setTimeout(() => console.log("Timeout callback"), 0);
Promise.resolve().then(() => console.log("Promise callback"));
console.log("Script end");

/*
  ACTUAL OUTPUT:
    Script start
    Script end
    Promise callback
    Timeout callback
  -> Matches the prediction.

  WHY Promises (microtasks) run before setTimeout (macrotasks):
  1. Synchronous code runs first on the call stack ("Script start", "Script end").
  2. setTimeout hands its callback to the Web API/timer, which later queues it in the
     MACROtask queue. Even with 0 ms, it is never run immediately.
  3. Promise.then callbacks go to the MICROtask queue.
  4. When the call stack empties, the event loop empties the whole microtask queue
     BEFORE picking the next macrotask. So "Promise callback" prints first.
*/
