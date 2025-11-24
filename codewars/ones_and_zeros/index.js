const binaryArrayToNumber = (arr) => {
  const reversedArr = arr.reverse();

  return reversedArr.reduce((acc, point, i) => (acc += point ? Math.pow(2, i) : 0), 0);
};

console.log(binaryArrayToNumber([0, 0, 0, 1])); //1, 'binaryArrayToNumber([0, 0, 0, 1])');
console.log(binaryArrayToNumber([0, 0, 1, 0])); // 2, 'binaryArrayToNumber([0, 0, 1, 0])');
console.log(binaryArrayToNumber([1, 1, 1, 1])); // 15, 'binaryArrayToNumber([1, 1, 1, 1])');
console.log(binaryArrayToNumber([0, 1, 1, 0])); // 6, 'binaryArrayToNumber([0, 1, 1, 0])');
