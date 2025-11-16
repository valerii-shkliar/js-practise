function scramble(str1, str2) {
  // Variant 1
  //   for (let i = 0; i < str2.length; i++) {
  //     if (!str1.includes(str2[i])) {
  //       return false;
  //     }
  //     str1 = str1.replace(str2[i], '');
  //   }

  // Variant 2
  //   if (str2 === '') {
  //     return true;
  //   }
  //   if (!str1.includes(str2[0])) {
  //     return false;
  //   } else {
  //     str1 = str1.replace(str2[0], '');
  //     str2 = str2.replace(str2[0], '');

  //     return scramble(str1, str2);
  //   }

  // Variant 3 (more optimal)
  const count = {};

  for (const letter of str1) {
    count[letter] = (count[letter] || 0) + 1;
  }

  for (const letter of str2) {
    if (!count[letter]) {
      return false;
    }
    count[letter]--;
  }
  return true;
}

console.log(scramble('rkqodlw', 'world')); // true ));
console.log(scramble('cedewaraaossoqqyt', 'codewars')); // true ));
console.log(scramble('katas', 'steak')); // false));
console.log(scramble('scriptjavx', 'javascript')); // false));
console.log(scramble('scriptingjava', 'javascript')); // true ));
console.log(scramble('scriptsjava', 'javascripts')); // true ));
console.log(scramble('javscripts', 'javascript')); // false));
console.log(scramble('jscripts', 'javascript')); // false));
console.log(scramble('aabbcamaomsccdd', 'commas')); // true ));
console.log(scramble('commas', 'commas')); // true ));
console.log(scramble('sammoc', 'commas')); // true ))
