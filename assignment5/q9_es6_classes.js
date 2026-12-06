// Q9 - Person -> Student using ES6 classes, compared with prototype version

// ---------- Prototype version ----------
function PersonProto(name) {
  this.name = name;
}
PersonProto.prototype.printName = function () {
  return `Name: ${this.name}`;
};

function StudentProto(name, branch) {
  PersonProto.call(this, name);
  this.branch = branch;
}
StudentProto.prototype = Object.create(PersonProto.prototype);
StudentProto.prototype.constructor = StudentProto;
StudentProto.prototype.printBranch = function () {
  return `Branch: ${this.branch}`;
};

// ---------- ES6 class version ----------
class Person {
  constructor(name) {
    this.name = name;
  }
  printName() {
    return `Name: ${this.name}`;
  }
}

class Student extends Person {
  constructor(name, branch) {
    super(name); // calls Person's constructor (required before using `this`)
    this.branch = branch;
  }
  printBranch() {
    return `Branch: ${this.branch}`;
  }
}

// ---------- Compare behaviour ----------
const protoStudent = new StudentProto("Ankita", "Computer Science");
const classStudent = new Student("Ankita", "Computer Science");

console.log("Prototype:", protoStudent.printName(), "|", protoStudent.printBranch());
console.log("Class    :", classStudent.printName(), "|", classStudent.printBranch());

console.log("Same output?",
  protoStudent.printName() === classStudent.printName() &&
  protoStudent.printBranch() === classStudent.printBranch()); // true

// Both use the same prototype chain under the hood
console.log("Class chain works:",
  Object.getPrototypeOf(Student.prototype) === Person.prototype); // true
console.log("instanceof:", classStudent instanceof Student, classStudent instanceof Person); // true true

/*
  ES6 classes are "syntactic sugar": same prototype mechanism, cleaner syntax.
  `extends` links the prototypes and `super()` replaces Person.call(this, ...).
*/
