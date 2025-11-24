function solution(number) {
  const divisors = [3, 5];
  let res = 0;

  if (number <= 0) {
    return res;
  }

  return Array.from({ length: number - 1 }, (_, i) => i + 1)
    .filter((num) => divisors.some((divisor) => num % divisor === 0))
    .reduce((sum, num) => sum + num, 0);
}

console.log(solution(-10));
console.log(solution(10));
console.log(solution(21));
