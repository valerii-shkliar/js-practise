function solution(number) {
  const listOfMultipleNumbers = [3, 5];
  let res = 0;

  if (Math.sign(number) === -1) {
    return res;
  }

  for (let i = 1; i < number; i++) {
    for (let j = 0; j < listOfMultipleNumbers.length; j++) {
      if (i % listOfMultipleNumbers[j] === 0) {
        res += i;
        break;
      }
    }
  }
  return res;
}

console.log(solution(-10));
console.log(solution(10));
console.log(solution(21));
