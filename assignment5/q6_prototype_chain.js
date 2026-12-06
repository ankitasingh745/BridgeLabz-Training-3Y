// Q6 - Prototype chain: Person -> Faculty -> Professor

// Level 1: Person
function Person(name) {
  this.name = name;
}
Person.prototype.introduce = function () {
  console.log(`Hi, I am ${this.name}`);
};

// Level 2: Faculty inherits Person
function Faculty(name, department) {
  Person.call(this, name);
  this.department = department;
}
Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;
Faculty.prototype.showDepartment = function () {
  console.log(`Department: ${this.department}`);
};

// Level 3: Professor inherits Faculty
function Professor(name, department, researchArea) {
  Faculty.call(this, name, department);
  this.researchArea = researchArea;
}
Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;
Professor.prototype.showResearch = function () {
  console.log(`Research area: ${this.researchArea}`);
};

const professor = new Professor("Dr. Sharma", "Computer Science", "Artificial Intelligence");

// The Professor object can use methods from every level of the chain
professor.introduce();       // from Person
professor.showDepartment();  // from Faculty
professor.showResearch();    // from Professor

console.log(professor instanceof Professor, professor instanceof Faculty, professor instanceof Person); // true true true
// Chain: professor -> Professor.prototype -> Faculty.prototype -> Person.prototype -> Object.prototype -> null
