// Q5 - Person -> Student inheritance with constructor functions

function Person(name) {
  this.name = name;
}

Person.prototype.printName = function () {
  console.log(`Name: ${this.name}`);
};

function Student(name, branch) {
  Person.call(this, name); // run Person constructor to set this.name
  this.branch = branch;
}

// Link prototypes: Student.prototype -> Person.prototype
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student; // restore the constructor reference

Student.prototype.printBranch = function () {
  console.log(`Branch: ${this.branch}`);
};

const student = new Student("Ankita", "Computer Science");

student.printName();   // found up the chain on Person.prototype
student.printBranch(); // found on Student.prototype

// Demonstrate the prototype chain
console.log(Object.getPrototypeOf(student) === Student.prototype);                 // true
console.log(Object.getPrototypeOf(Student.prototype) === Person.prototype);       // true
console.log(student instanceof Student, student instanceof Person);                // true true
// Chain: student -> Student.prototype -> Person.prototype -> Object.prototype -> null
