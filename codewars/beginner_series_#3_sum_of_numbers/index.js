function getSum(a, b) {
  let res = 0;

  if (a === b) return a;

  if (a < b) {
    for (let i = a; i <= b; i++) {
      res += i;
    }
  }
  if (a > b) {
    for (let i = a; i >= b; i--) {
      res += i;
    }
  }
  return res;
}

console.log(getSum(0, -1)); // -1);
console.log(getSum(0, 1)); //  1);
console.log(getSum(2, 2)); //  2);
