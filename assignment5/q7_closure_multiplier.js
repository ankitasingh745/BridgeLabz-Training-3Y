// Q7 - Closure: makeMultiplier(multiplier)

function makeMultiplier(multiplier) {
  // This inner function "remembers" `multiplier` from its parent scope
  return function (number) {
    return number * multiplier;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

/*
  How closure works:
  1. makeMultiplier(3) runs, creating a local variable multiplier = 3.
  2. It returns the inner function, then makeMultiplier finishes.
  3. Normally its local variables would disappear, but the inner function still
     uses `multiplier`, so JavaScript keeps that variable alive for it.
  4. That inner function plus its remembered variables is called a CLOSURE.
  5. Each call to makeMultiplier creates a separate closure, so double keeps 2
     and triple keeps 3, independent of each other.
*/
