function toCamelCase(str) {
  if (str === '') return '';
  if (typeof str === 'string') {
    const wordsArr = str.split(/[-_]/g);
    let res = '';

    wordsArr.forEach((word, i) => {
      if (i === 0) {
        res += word;
        return;
      }
      const upperFirstLetterWord = word.replace(word[0], word[0].toUpperCase());
      res += upperFirstLetterWord;
    });
    return res;
  }
}

console.log(toCamelCase(''));
console.log(toCamelCase('the_stealth_warrior')); // 'theStealthWarrior';
console.log(toCamelCase('The-Stealth-Warrior')); // 'TheStealthWarrior'
console.log(toCamelCase('A-B-C')); // 'ABC'
