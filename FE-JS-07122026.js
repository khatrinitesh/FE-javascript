/*
// JavaScript Array Method Assignments
// ==================================

// Complete each function using only the array method suggested in its comment.
// Do not mutate the original array unless the assignment specifically allows it.

// Run the file with: node FE-JS-07122026.js
// */

// // 1. Use map() to add 5 to every number.
// function addFive(numbers) {
//   return numbers.map((number) => number + 5);
// }

// // 2. Use filter() to return only even numbers.
// function getEvenNumbers(numbers) {
//   return numbers.filter((number) => number % 2 === 0);
// }

// // 3. Use map() to return an array containing only student names.
// function getStudentNames(students) {
//   return students.map((student) => student.name);
// }

// // 4. Use find() to return the first student whose score is at least 75.
// function getFirstPassingStudent(students) {
//   return students.find((student) => student.score >= 75);
// }

// // 5. Use some() to check whether an array contains any negative number.
// function hasNegativeNumber(numbers) {
//   return numbers.some((number) => number < 0);
// }

// // 6. Use every() to check whether all ages are 18 or older.
// function areAdults(ages) {
//   return ages.every((age) => age >= 18);
// }

// // 7. Use reduce() to calculate the total of all prices.
// function getCartTotal(prices) {
//   return prices.reduce((total, price) => total + price, 0);
// }

// // 8. Use reduce() to count how many times each product appears.
// function countProducts(products) {
//   return products.reduce((counts, product) => {
//     counts[product] = (counts[product] || 0) + 1;
//     return counts;
//   }, {});
// }

// // 9. Use sort() on a copy to return scores from highest to lowest.
// // Return a new array and do not change the original array.
// function sortScoresDescending(scores) {
//   return [...scores].sort((a, b) => b - a);
// }

// // 10. Use flat() to convert a 2D array into a 1D array.
// function flattenNumbers(groups) {
//   return groups.flat();
// }

// // 11. Use at() to return the last item of an array.
// function getLastItem(items) {
//   return items.at(-1);
// }

// // 12. Use includes() to check whether a value is present.
// function containsValue(items, value) {
//   return items.includes(value);
// }

// // 13. Use findIndex() to locate the user with a given id.
// function getUserIndex(users, id) {
//   return users.findIndex((user) => user.id === id);
// }

// // 14. Use slice() to return the first 3 items.
// function getFirstThree(items) {
//   return items.slice(0, 3);
// }

// // 15. Use splice() to remove the item at a given index.
// // The original array may be changed.
// function removeAt(items, index) {
//   items.splice(index, 1);
//   return items;
// }

// // 16. Use spread syntax and map() to format this product data:
// // Input: [{ name: "Pen", price: 10 }, { name: "Book", price: 100 }]
// // Output: ["Pen costs Rs.10", "Book costs Rs.100"]
// function formatProducts(products) {
//   return products.map(({ name, price }) => `${name} costs Rs.${price}`);
// }

// // 17. Use filter(), map(), and reduce() together to calculate the
// // total of the in-stock items in this array:
// // [{ name: "Pen", price: 10, inStock: true }, ...]
// function getInStockTotal(products) {
//   return products
//     .filter((product) => product.inStock)
//     .map((product) => product.price)
//     .reduce((total, price) => total + price, 0);
// }

// // 18. Use flatMap() to convert departments into a list of employee names.
// // Example input:
// // [
// //   { department: "IT", employees: ["Amit", "Neha"] },
// //   { department: "HR", employees: ["Sara"] }
// // ]
// function getAllEmployeeNames(departments) {
//   return departments.flatMap((department) => department.employees);
// }

// // 19. Use Array.from() to create an array of 1 to n.
// function createNumberRange(n) {
//   return Array.from({ length: n }, (_, index) => index + 1);
// }

// // 20. Merge two arrays, remove duplicate values, and sort the result.
// // Use Set and spread syntax.
// function mergeUniqueSorted(first, second) {
//   return [...new Set([...first, ...second])].sort((a, b) => a - b);
// }

// /*
// Bonus assignments
// =================

// 21. Convert an array of words to an object that stores the length of each word.
//     Example: ["go", "javascript"] -> { go: 2, javascript: 10 }
//     Suggested method: reduce()

// 22. Implement Array.prototype.myMap() that works like map().
//     Do not use the built-in map() method inside your implementation.

// 23. Use reduce() to find the student with the highest score.

// 24. Group students by grade.
//     Example: { A: ["Amit"], B: ["Sara"] }
//     Suggested method: reduce()

// 25. Chunk an array into groups of a given size.
//     Example: chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]
//     Suggested methods: slice() or reduce()
// */

// // 21. Convert words into an object containing their lengths.
// function getWordLengths(words) {
//   return words.reduce((lengths, word) => {
//     lengths[word] = word.length;
//     return lengths;
//   }, {});
// }

// // 22. Implement map() as a custom array method.
// Array.prototype.myMap = function (callback) {
//   const result = [];

//   for (let index = 0; index < this.length; index++) {
//     if (index in this) {
//       result.push(callback(this[index], index, this));
//     }
//   }

//   return result;
// };

// // 23. Find the student with the highest score.
// function getHighestScoringStudent(students) {
//   return students.reduce((highest, student) => {
//     return student.score > highest.score ? student : highest;
//   });
// }

// // 24. Group student names by grade.
// function groupStudentsByGrade(students) {
//   return students.reduce((groups, student) => {
//     if (!groups[student.grade]) {
//       groups[student.grade] = [];
//     }

//     groups[student.grade].push(student.name);
//     return groups;
//   }, {});
// }

// // 25. Split an array into chunks of the requested size.
// function chunk(items, size) {
//   if (size <= 0) {
//     return [];
//   }

//   return items.reduce((chunks, item, index) => {
//     if (index % size === 0) {
//       chunks.push([]);
//     }

//     chunks[chunks.length - 1].push(item);
//     return chunks;
//   }, []);
// }

// // Example input and output
// const numbers = [1, 2, 3];
// const mixedNumbers = [1, 2, 3, 4, 5, 6];
// const numbersWithNegative = [2, 0, -3, 5];
// const ages = [18, 21, 25];
// const prices = [100, 250, 50];
// const productNames = ["Pen", "Book", "Pen"];
// const scores = [55, 90, 75, 40];
// const students = [
//   { name: "Amit", score: 65, grade: "B" },
//   { name: "Sara", score: 92, grade: "A" },
//   { name: "Neha", score: 78, grade: "A" },
// ];
// const nestedNumbers = [[1, 2], [3, 4], [5]];
// const letters = ["A", "B", "C"];
// const users = [{ id: 10 }, { id: 20 }];
// const firstThreeSource = [10, 20, 30, 40];
// const listToRemoveFrom = [10, 20, 30];
// const smallProductList = [
//   { name: "Pen", price: 10 },
//   { name: "Book", price: 100 },
// ];
// const products = [
//   { name: "Pen", price: 10, inStock: true },
//   { name: "Book", price: 100, inStock: false },
//   { name: "Bag", price: 500, inStock: true },
// ];
// const departments = [
//   { department: "IT", employees: ["Amit", "Neha"] },
//   { department: "HR", employees: ["Sara"] },
// ];
// const words = ["go", "javascript"];
// const mapSource = [1, 2, 3];
// const chunkSource = [1, 2, 3, 4, 5];

// const addedFive = addFive(numbers);
// const evenNumbers = getEvenNumbers(mixedNumbers);
// const studentNames = getStudentNames(students);
// const passingStudent = getFirstPassingStudent(students);
// const hasNegative = hasNegativeNumber(numbersWithNegative);
// const allAdults = areAdults(ages);
// const cartTotal = getCartTotal(prices);
// const productCounts = countProducts(productNames);
// const descendingScores = sortScoresDescending(scores);
// const flatNumbers = flattenNumbers(nestedNumbers);
// const lastItem = getLastItem(letters);
// const containsB = containsValue(letters, "B");
// const userIndex = getUserIndex(users, 20);
// const firstThree = getFirstThree(firstThreeSource);
// const removedItemList = removeAt(listToRemoveFrom, 1);
// const formattedProducts = formatProducts(smallProductList);
// const inStockTotal = getInStockTotal(products);
// const employeeNames = getAllEmployeeNames(departments);
// const numberRange = createNumberRange(5);
// const uniqueSorted = mergeUniqueSorted([5, 2, 8], [2, 7, 8]);
// const wordLengths = getWordLengths(words);
// const doubledNumbers = mapSource.myMap((number) => number * 2);
// const highestScoringStudent = getHighestScoringStudent(students);
// const studentsByGrade = groupStudentsByGrade(students);
// const chunkedNumbers = chunk(chunkSource, 2);

// console.log("addFive:", addedFive);
// console.log("getEvenNumbers:", evenNumbers);
// console.log("getStudentNames:", studentNames);
// console.log("getFirstPassingStudent:", passingStudent);
// console.log("hasNegativeNumber:", hasNegative);
// console.log("areAdults:", allAdults);
// console.log("getCartTotal:", cartTotal);
// console.log("countProducts:", productCounts);
// console.log("sortScoresDescending:", descendingScores);
// console.log("flattenNumbers:", flatNumbers);
// console.log("getLastItem:", lastItem);
// console.log("containsValue:", containsB);
// console.log("getUserIndex:", userIndex);
// console.log("getFirstThree:", firstThree);
// console.log("removeAt:", removedItemList);
// console.log("formatProducts:", formattedProducts);
// console.log("getInStockTotal:", inStockTotal);
// console.log("getAllEmployeeNames:", employeeNames);
// console.log("createNumberRange:", numberRange);
// console.log("mergeUniqueSorted:", uniqueSorted);
// console.log("getWordLengths:", wordLengths);
// console.log("myMap:", doubledNumbers);
// console.log("getHighestScoringStudent:", highestScoringStudent);
// console.log("groupStudentsByGrade:", studentsByGrade);
// console.log("chunk:", chunkedNumbers);

/*
Next Array Method Practice Questions
====================================

Write the function for each question and test it using the provided data.
*/

// 26. Use push() to add "Grapes" to the fruitNames array.
// Input: ["Apple", "Banana"]
// Output: ["Apple", "Banana", "Grapes"]
// function addFruits(fruits) {
//   fruits.push("Grapes", "Cherry", "Pineapple", "Mango");
//   return fruits;
// }
// const fruits = ["Apple", "Banana"];
// const updatedFruits = addFruits(fruits);

// console.log("Fruits:", updatedFruits);

// 27. Use pop() to remove and return the last product.
// Input: ["Pen", "Book", "Bag"]
// Output: "Bag"
// function removeLastProduct(products) {
//   return products.pop();
// }
// const products = ["pen", "book", "stationery", "bag"];
// const removedProduct = removeLastProduct(products);
// console.log(products);
// console.log(removeLastProduct);

// 28. Use unshift() to add "Monday" at the beginning.
// Input: ["Tuesday", "Wednesday"]
// Output: ["Monday", "Tuesday", "Wednesday"]
// function addMonday(days) {
//   days.unshift("Monday");
//   return days;
// }
// const days = ["Tuesday", "Wednesday"];
// console.log(addMonday(days));

// 29. Use shift() to remove and return the first city.
// Input: ["Delhi", "Mumbai", "Pune"]
// Output: "Delhi"
// function removeFirstCity(cities) {
//   cities.shift();
//   return cities;
// }
// const cities = ["Mumbai", "Rajasthan", "Delhi", "Goa", "Pune"];
// console.log(cities);
// console.log(removeFirstCity(cities));

// 30. Use indexOf() to find the position of "Blue".
// Input: ["Red", "Green", "Blue"]
// Output: 2
// function findColorIndex(colors) {
//   return colors.findIndex((color) => color === "blue");
// }
// const colors = ["red", "orange", "green", "yellow", "blue", "watermelon", "pineapple"];
// console.log(colors);
// console.log(findColorIndex(colors));

// 31. Use lastIndexOf() to find the last position of 5.
// Input: [5, 2, 5, 8]
// Output: 2
// function findLastNumberIndex(numbers) {
//   return numbers.lastIndexOf(5);
// }
// const numbers = [5, 2, 5, 8];
// console.log(findLastNumberIndex(numbers));

// 32. Use concat() to join firstNames and lastNames.
// Input: ["Amit"], ["Sara"]
// Output: ["Amit", "Sara"]
// function joinNames(firstNames, lastNames) {
//   return firstNames.concat(lastNames);
// }
// const firstNames = ["amit"];
// const lastNames = ["Sara"];
// console.log(joinNames(firstNames, lastNames));

// 33. Use join() to convert ["Java", "Script"] into "JavaScript".
// function joinWords(words) {
//   return words.join("");
// }
// const words = ["java", "script"];
// console.log(joinWords(words));

// 34. Use reverse() on a copy of the array.
// Do not change the original array.
// Input: [1, 2, 3]
// Output: [3, 2, 1]
// function reverseNumbers(numbers) {
//   return numbers.reverse();
// }
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(reverseNumbers(numbers));

// 35. Use fill() on a copy to replace all values with 0.
// Do not change the original array.
// Input: [1, 2, 3, 4]
// Output: [0, 0, 0, 0]
// function fillWithZero(numbers) {
//   return numbers.fill(0);
// }
// const numbers = [66, 4422, 44, 55, 66];
// console.log(fillWithZero(numbers));

// 36. Use copyWithin() on a copy to copy [3, 4] to the first position.
// Input: [1, 2, 3, 4, 5]
// Expected result: [3, 4, 3, 4, 5]
// function copyWithinExample(numbers) {
//   return [...numbers].copyWithin(0, 2, 4);
// }
// const numbers = [1, 2, 3, 4, 5];
// console.log(copyWithinExample(numbers));

// 37. Use entries() to create an array of [index, value] pairs.
// Input: ["A", "B", "C"]
// Output: [[0, "A"], [1, "B"], [2, "C"]]
// function getEntries(items) {
//   return [...items].entries();
// }
// const items = ["A", "B", "C"];
// console.log(getEntries(items));

// 38. Use keys() to return all indexes of an array.
// Input: ["A", "B", "C"]
// Output: [0, 1, 2]
// function getIndexes(items) {
//   return [...items.keys()];
// }
// const items = ["a", "b", "c"];
// console.log(getIndexes(items));

// 39. Use values() to return a copy of all array values.
// Input: [10, 20, 30]
// Output: [10, 20, 30]
// function getValues(items) {
//   return [...items.values()]; // TODO
// }
// const items = [10, 20, 30];
// console.log(getValues(items));

// 40. Use toString() to convert [25, 30, 35] into "25,30,35".
// function convertToString(numbers) {
//   return numbers.toString(); // TODO
// }
// const numbers = [25, 30, 45];
// console.log(convertToString(numbers));

// 41. Use toLocaleString() to convert [1000, 2000] into a string.
// The expected output may vary by location.
// function convertToLocaleString(numbers) {
//   return [...numbers.toLocaleString()];
// }
// const numbers = [44, 55, 77, 77];
// console.log(convertToLocaleString(numbers));

// 42. Use isArray() to check whether the value is an array.
// function checkIsArray(value) {
//   return Array.isArray(value);
// }
// console.log(checkIsArray([1, 2, 3, 4]));
// console.log(checkIsArray("hello"));

// 43. Use Array.of() to create an array from separate values.
// Input: 10, 20, 30
// Output: [10, 20, 30]
// function createArrayWithOf(first, second, third) {
//   return Array.of(first, second, third);
// }
// console.log(createArrayWithOf(255, 5656, 859859));

// 44. Use findLast() to find the last student with a score above 70.
// Input: [{ name: "Amit", score: 80 }, { name: "Sara", score: 60 }, { name: "Neha", score: 90 }]
// Output: { name: "Neha", score: 90 }
// function findLastPassingStudent(students) {
//   return students.findLast((student) => student.score > 70);
// }
// const students = [
//   { name: "amit", score: 80 },
//   { name: "sara", score: 60 },
//   { name: "neha", score: 90 },
// ];
// console.log(findLastPassingStudent(students));

// 45. Use findLastIndex() to find the last index of "Pen".
// Input: ["Pen", "Book", "Pen", "Bag"]
// Output: 2
// function findLastProductIndex(products) {
//   return products.findLastIndex((product) => product == "Pen");
// }
// const products = ["Pen", "Book", "Pen", "Bag"];
// console.log(findLastProductIndex(products));

// 46. Use flat() with a depth of 2 on this nested array.
// Input: [1, [2, [3, [4]]]]
// Output: [1, 2, 3, [4]]
// function flattenWithDepth(numbers) {
//   return numbers.flat(2);
// }
// const numbers = [1, [2, [3, [4]]]];
// console.log(flattenWithDepth(numbers));

// 47. Use with() to replace an item without changing the original array.
// Input: [10, 20, 30], index 1, value 25
// Output: [10, 25, 30]
// function replaceWith(items, index, value) {
//   return items.with(index, value);
// }
// const items = [10, 20, 30];
// console.log(replaceWith(items, 1, 25));

// 48. Use toSorted() to sort numbers without changing the original array.
// Input: [40, 10, 30, 20]
// Output: [10, 20, 30, 40]
// function sortWithoutMutation(numbers) {
//   return numbers.toSorted((a, b) => a - b);
// }
// const numbers = [40, 10, 30, 20];
// console.log(sortWithoutMutation(numbers));

// console.log(Boolean(1));
// console.log(Boolean(""));
// const flag = new Boolean(false);
// console.log(typeof flag);
// console.log(Boolean(flag));

// const value = true;
// console.log(value.constructor === Boolean);

// console.log(Boolean.prototype.constructor === Boolean);
// console.log(true.toString());
// console.log(true.toString());
// console.log(new Boolean(false));

// JavaScript Date Reference Examples
const dateReference = new Date("2024-01-15T10:20:30.400Z");

console.log("Date object:", dateReference);
console.log("Constructor:", dateReference.constructor === Date);
console.log("Local date parts:", {
  dayOfMonth: dateReference.getDate(),
  dayOfWeek: dateReference.getDay(),
  fullYear: dateReference.getFullYear(),
  hours: dateReference.getHours(),
  minutes: dateReference.getMinutes(),
  seconds: dateReference.getSeconds(),
  milliseconds: dateReference.getMilliseconds(),
  month: dateReference.getMonth(),
});
console.log("UTC date parts:", {
  dayOfMonth: dateReference.getUTCDate(),
  dayOfWeek: dateReference.getUTCDay(),
  fullYear: dateReference.getUTCFullYear(),
  hours: dateReference.getUTCHours(),
  minutes: dateReference.getUTCMinutes(),
  seconds: dateReference.getUTCSeconds(),
  milliseconds: dateReference.getUTCMilliseconds(),
  month: dateReference.getUTCMonth(),
});
console.log("Milliseconds since Unix epoch:", dateReference.getTime());
console.log("Timezone offset in minutes:", dateReference.getTimezoneOffset());
console.log("Date.now():", Date.now());
console.log("Date.parse():", Date.parse("2024-01-15T10:20:30.400Z"));
console.log("Date.UTC():", Date.UTC(2024, 0, 15, 10, 20, 30, 400));

const updatedDate = new Date(dateReference);
updatedDate.setTime(dateReference.getTime());
updatedDate.setDate(20);
updatedDate.setFullYear(2025);
updatedDate.setHours(12);
updatedDate.setMilliseconds(500);
updatedDate.setMinutes(45);
updatedDate.setMonth(5);
updatedDate.setSeconds(10);
console.log("Updated local date:", updatedDate);

const updatedUTCDate = new Date(dateReference);
updatedUTCDate.setUTCDate(20);
updatedUTCDate.setUTCFullYear(2025);
updatedUTCDate.setUTCHours(12);
updatedUTCDate.setUTCMilliseconds(500);
updatedUTCDate.setUTCMinutes(45);
updatedUTCDate.setUTCMonth(5);
updatedUTCDate.setUTCSeconds(10);
console.log("Updated UTC date:", updatedUTCDate.toISOString());

console.log("toDateString():", dateReference.toDateString());
console.log("toISOString():", dateReference.toISOString());
console.log("toJSON():", dateReference.toJSON());
console.log("toLocaleDateString():", dateReference.toLocaleDateString());
console.log("toLocaleTimeString():", dateReference.toLocaleTimeString());
console.log("toLocaleString():", dateReference.toLocaleString());
console.log("toString():", dateReference.toString());
console.log("toTimeString():", dateReference.toTimeString());
console.log("toUTCString():", dateReference.toUTCString());
console.log("valueOf():", dateReference.valueOf());
console.log("Date.prototype.constructor:", Date.prototype.constructor === Date);

// getYear(), setYear(), and toGMTString() are deprecated.
// Prefer getFullYear(), setFullYear(), and toUTCString().

// JavaScript Function Reference Examples
function greetPerson(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const personToGreet = { name: "Maya" };

console.log("call():", greetPerson.call(personToGreet, "Hello", "!"));
console.log("apply():", greetPerson.apply(personToGreet, ["Hi", "!"]));
const greetMaya = greetPerson.bind(personToGreet, "Welcome");
console.log("bind():", greetMaya("!"));
console.log("Function length:", greetPerson.length);
console.log("Function name:", greetPerson.name);
console.log("Function source:", greetPerson.toString());

// JavaScript Iterator Helper Examples
const iteratorNumbers = [1, 2, 3, 4, 5];

if (typeof Iterator === "undefined" || typeof Iterator.from !== "function") {
  console.log("Iterator Helpers require a JavaScript runtime that supports Iterator.from().");
} else {
  console.log("drop():", Array.from(Iterator.from(iteratorNumbers).drop(2)));
  console.log(
    "every():",
    Iterator.from(iteratorNumbers).every((number) => number > 0),
  );
  console.log("filter():", Array.from(Iterator.from(iteratorNumbers).filter((number) => number % 2 === 0)));
  console.log(
    "find():",
    Iterator.from(iteratorNumbers).find((number) => number > 3),
  );
  console.log("flatMap():", Array.from(Iterator.from(iteratorNumbers).flatMap((number) => [number, number * 10])));

  const iteratedNumbers = [];
  Iterator.from(iteratorNumbers).forEach((number) => iteratedNumbers.push(number * 2));
  console.log("forEach():", iteratedNumbers);
  console.log("from():", Array.from(Iterator.from(new Set([1, 2, 2, 3]))));
  console.log("map():", Array.from(Iterator.from(iteratorNumbers).map((number) => number * 2)));
  console.log(
    "reduce():",
    Iterator.from(iteratorNumbers).reduce((total, number) => total + number, 0),
  );
  console.log(
    "some():",
    Iterator.from(iteratorNumbers).some((number) => number > 4),
  );
  console.log("take():", Array.from(Iterator.from(iteratorNumbers).take(3)));
}

// JavaScript JSON Reference Examples
const studentJson = '{"name":"Asha","age":22,"isStudent":true}';
const parsedStudent = JSON.parse(studentJson);
console.log("JSON.parse():", parsedStudent);

const studentObject = { name: "Ravi", age: 25, isStudent: false };
const studentJsonString = JSON.stringify(studentObject);
console.log("JSON.stringify():", studentJsonString);

// JavaScript Map Reference Examples
const studentMap = new Map();
studentMap.set("name", "Asha");
studentMap.set("age", 22);
console.log("Map get():", studentMap.get("name"));
console.log("Map has():", studentMap.has("age"));
console.log("Map size:", studentMap.size);
console.log("Map keys():", Array.from(studentMap.keys()));
console.log("Map values():", Array.from(studentMap.values()));
console.log("Map entries():", Array.from(studentMap.entries()));

studentMap.forEach((value, key) => {
  console.log(`Map forEach(): ${key} = ${value}`);
});

console.log("Map delete():", studentMap.delete("age"));
console.log("Map after delete():", Array.from(studentMap.entries()));
studentMap.clear();
console.log("Map after clear():", studentMap.size);

const studentsForGrouping = [
  { name: "Asha", grade: "A" },
  { name: "Ravi", grade: "B" },
  { name: "Mina", grade: "A" },
];

if (typeof Map.groupBy === "function") {
  const studentsByGrade = Map.groupBy(studentsForGrouping, (student) => student.grade);
  console.log("Map.groupBy():", Array.from(studentsByGrade.entries()));
} else {
  console.log("Map.groupBy() requires a JavaScript runtime that supports it.");
}
const groupWiseProduct = new Map();
groupWiseProduct.set("name", "nitesh");
groupWiseProduct.set("age", 31);
console.log(groupWiseProduct);
console.log(groupWiseProduct.size);
console.log(groupWiseProduct.get("name"));
const BoschWise = [
  { id: 1, product: "filtration", price: 1000 },
  { id: 2, product: "diesel", price: 2000 },
];
console.log(Array.from(BoschWise));
const CricketWise = [
  { id: 1, product: "batting", price: 1000 },
  { id: 2, product: "bowling", price: 2000 },
];
console.log(Array.from(CricketWise));
const footballProducts = [
  { id: 1, product: "Football", price: 799 },
  { id: 2, product: "Football Shoes", price: 1999 },
  { id: 3, product: "Shin Guards", price: 399 },
  { id: 4, product: "Football Socks", price: 249 },
  { id: 5, product: "Goalkeeper Gloves", price: 899 },
  { id: 6, product: "Football Jersey", price: 699 },
  { id: 7, product: "Football Shorts", price: 499 },
  { id: 8, product: "Training Cones", price: 349 },
  { id: 9, product: "Agility Ladder", price: 799 },
  { id: 10, product: "Air Pump", price: 299 },
  { id: 11, product: "Referee Whistle", price: 199 },
  { id: 12, product: "Captain Armband", price: 199 },
  { id: 13, product: "Football Goal Net", price: 1999 },
  { id: 14, product: "Water Bottle", price: 399 },
  { id: 15, product: "Football Kit Bag", price: 999 },
];
console.log(Array.from(footballProducts));
