// Q4 - Constructor function + prototype method

// Constructor function: creates a car with its own brand and model
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

// Method added to the PROTOTYPE, so it is stored once and shared by all cars
Car.prototype.getDetails = function () {
  console.log(`Brand: ${this.brand}, Model: ${this.model}`);
};

const car1 = new Car("Toyota", "Fortuner");
const car2 = new Car("Honda", "City");

car1.getDetails();
car2.getDetails();

// Proof of method sharing: both objects point to the SAME function
console.log("Same method shared?", car1.getDetails === car2.getDetails); // true
console.log("Method on object itself?", car1.hasOwnProperty("getDetails")); // false
console.log("Method on prototype?", Car.prototype.hasOwnProperty("getDetails")); // true
