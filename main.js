const student = {  name: "Ivan",  age: 21,  skills: ["js", "css"] };
let {name, age} = student;
console.log(name, age);


let {skills} = student;
console.log(skills);


function printStudent({name, age}) {
  console.log(`Student ${name}, age ${age}`);
}

printStudent(student);

function sumAndMultiply(first, ...rest) {
  const sum = rest.reduce((is, num) => is + num, 0);
  return sum * first;
}

const arrayFirst = [4, 5, 6]
const arraySecond = [1, 2]
const arrayThird = [9, 10]
const arrayFourth = [3]
const arrayFiveth = [7, 8]

let finalResult = [...arrayFirst, ...arraySecond, ...arrayThird, ...arrayFourth, ...arrayFiveth].sort((a,b) => a - b)
console.log(finalResult);
