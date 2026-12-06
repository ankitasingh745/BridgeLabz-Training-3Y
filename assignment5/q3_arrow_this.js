// Q3 - Arrow function vs normal function: `this`

// ---------- Version 1: arrow function (this.name is undefined) ----------
const userArrow = {
  name: "Ankita",
  showName: () => {
    console.log("Arrow function:", this.name);
  },
};
userArrow.showName(); // undefined

/*
  WHY this.name is undefined:
  Arrow functions do NOT have their own `this`. They take `this` from the place
  where they were WRITTEN (the outer/lexical scope), not from the object that
  calls them. Here the outer scope is the module/global scope, not userArrow,
  so `this.name` looks for `name` there and finds nothing.
  (In Node modules `this` is {}; in a browser it is window.)
*/

// ---------- Version 2: fix using a normal function ----------
const userNormal = {
  name: "Ankita",
  showName: function () {
    console.log("Normal function:", this.name);
  },
};
userNormal.showName(); // Ankita

/*
  A normal function gets `this` based on HOW it is called.
  Called as userNormal.showName(), so `this` is userNormal and this.name works.
*/
