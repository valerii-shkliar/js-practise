function sumUpNumbers(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    const subStrArr = arr[i].match(/[\d]+/g);
    const isHas3NumbersInEnd = /[\.,][\d]{3}$/.test(arr[i]);
    const isHasDots = /[\.]+/.test(arr[i]);
    const isHasCommas = /[,]+/.test(arr[i]);
    const isHasDecimal = (isHasCommas && isHasDots) || !isHas3NumbersInEnd || subStrArr.length <= 2;

    const str = subStrArr.reduce((acc, str, i) => {
      if (i === subStrArr.length - 1 && i !== 0 && isHasDecimal) {
        return acc + ('.' + str);
      }
      return acc + str;
    }, '');
    const modifiedNumber = Number(str);

    sum += modifiedNumber;
  }

  const str = sum.toFixed(2);

  const reversedStr = str.match(/[\d]+/)[0].split('').reverse().join('');
  const decimalPart = str.includes('.') ? '.' + str.split('.')[1] : '';

  const wholeNumber = reversedStr
    .match(/[\d]{3}|[\d]{1,2}/g)
    .filter(Boolean)
    .reverse()
    .reduce((acc, str, i) => acc + ((i === 0 ? '' : ',') + str.split('').reverse().join('')), '');

  return wholeNumber + decimalPart;
}

// console.log(sumUpNumbers(['1,234.34', '1.324,2', '14'])); // "2,572.54"
console.log(sumUpNumbers(['2572.54', '27', '8253.06', '12693.659'])); // '23,546.26'
// console.log(sumUpNumbers(['2.572.5922'])); //'2.572.59'
// console.log(sumUpNumbers(['12693.659'])); //'12,693.66'
