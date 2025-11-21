function sum(num1, num2) {
  return num1 + num2;
}
console.log(sum(4, 8));

function upperCase(str) {
  return str.toUpperCase();
}
console.log(upperCase('hello, world'));

function powNumbers(arr) {
  return arr.map((num) => Math.pow(num, 2));
}
console.log(powNumbers([4, 8, 5]));
