function lookAndWrite(n) {
  const start = '11';
  let base = start;
  const numbersQuantity = {};

  for (let i = 0; i < n; i++) {
    createQuant(base, numbersQuantity);

    const newLooking = generateString(numbersQuantity);

    base += newLooking;
  }
  return base.length;
}

function createQuant(base, numbersQuantity) {
  for (let i = 0; i < base.length; i++) {
    const regExp = new RegExp(`${base[i]}`, 'g');
    const quantity = base.match(regExp).length;

    if (!(base[i] in numbersQuantity)) {
      numbersQuantity[base[i]] = quantity;
    } else if (numbersQuantity[base[i]] !== quantity) {
      numbersQuantity[base[i]] = quantity;
    }
  }
  return numbersQuantity;
}

function generateString(quant) {
  let str = '';

  for (const key in quant) {
    if (!Object.hasOwn(quant, key)) continue;
    str += quant[key] + key;
  }
  return str;
}

console.log(lookAndWrite(0)); // to.equal(2);
console.log(lookAndWrite(1)); // to.equal(4);
console.log(lookAndWrite(2)); // to.equal(8);
console.log(lookAndWrite(3)); // to.equal(14);
console.log(lookAndWrite(4)); // to.equal(22);
