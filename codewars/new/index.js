function solution(str, ending) {
  const charactersArr = ['.', '(', ')', '{', '}', '$', '^'];
  let adoptedEnding = '';

  for (let i = 0; i < ending.length; i++) {
    if (charactersArr.includes(ending[i])) {
      adoptedEnding += '\\';
    }
    adoptedEnding += ending[i];
  }
  const regExp = new RegExp(`${adoptedEnding}$`);

  return regExp.test(str);
}

console.log(solution('abcde', 'cde')); // true);
console.log(solution('abcde', 'abc')); // false);
console.log(solution('empty ending', '')); //  true);
console.log(solution('', 'empty string')); // false);
console.log(solution('', '')); // true);
console.log(solution('ayxa', '.')); // false);
