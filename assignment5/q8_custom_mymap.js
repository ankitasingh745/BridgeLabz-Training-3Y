// Q8 - Custom array method myMap() on Array.prototype

Array.prototype.myMap = function (callback) {
  const result = [];
  // `this` is the array on which myMap is called
  for (let index = 0; index < this.length; index++) {
    // Like built-in map: callback gets (element, index, array)
    result.push(callback(this[index], index, this));
  }
  return result; // original array is NOT changed
};

const numbers = [1, 2, 3];
console.log(numbers.myMap((num) => num * 2));           // [2, 4, 6]
console.log(numbers.myMap((num, i) => `${i}:${num}`));  // [ '0:1', '1:2', '2:3' ]
console.log("Original unchanged:", numbers);            // [1, 2, 3]

// Compare with the built-in map
console.log("Built-in map:", numbers.map((num) => num * 2));
