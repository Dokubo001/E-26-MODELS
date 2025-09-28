const arr1 = [1, 2, 3];
const arr2 = [4, 5];
const merged = [...arr1, ...arr2];

console.log(merged);

const user = { name: "John", age: 25 };
const updatedUser = { ...user, city: "Lagos" };

console.log(updatedUser);