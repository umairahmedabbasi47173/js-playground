//  Merge Arrays
function mergeArrays(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}
console.log("Merge Arrays:", mergeArrays([1, 2, 3], [3, 4, 5]));

//  Filter Objects
function filterAdults(people) {
  return people.filter(person => person.age >= 18);
}
const people = [
  { name: "Ali", age: 17 },
  { name: "Sara", age: 21 },
  { name: "Umair", age: 19 }
];
console.log("Filter Adults:", filterAdults(people));

//  Find Max Value
function findMax(numbers) {
  return Math.max(...numbers);
}
console.log("Find Max:", findMax([10, 50, 20]));

//  Group By Property
function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    acc[item[key]] = acc[item[key]] || [];
    acc[item[key]].push(item);
    return acc;
  }, {});
}
const employees = [
  { name: "Ali", dept: "IT" },
  { name: "Sara", dept: "HR" },
  { name: "Umair", dept: "IT" }
];
console.log("Group By:", groupBy(employees, "dept"));

//  Unique By Property
function uniqueBy(arr, key) {
  const seen = new Set();
  return arr.filter(item => {
    if (seen.has(item[key])) return false;
    seen.add(item[key]);
    return true;
  });
}
const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" },
  { id: 1, name: "Ali" }
];
console.log("Unique By:", uniqueBy(users, "id"));
