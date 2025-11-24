function frame(score) {
  const regExp = new RegExp('\\([,\\d ]{1,7}\\)', 'g');
  const scoreWithoutMaxPoints = score.replace(regExp, '');
  const framesArr = scoreWithoutMaxPoints.split('; ');
  let firstPlayerScore = 0;
  let secondPlayerScore = 0;

  for (let i = 0; i < framesArr.length; i++) {
    let [firstPlayerScoreStr, secondPlayerScoreStr] = framesArr[i].split('-');

    Number(firstPlayerScoreStr) > Number(secondPlayerScoreStr)
      ? firstPlayerScore++
      : secondPlayerScore++;
  }
  return [firstPlayerScore, secondPlayerScore];
}

var score =
  '24-79(72); 16-101(53); 86(58)-27; 31-90(74); 0-115(115); 67-40; 61-21; 81(55)-23; 51-14; 124(56,68)-4; 67-12; 108(85)-15; 1-117(117); 1-92(92); 130(112)-0; 1-106(53); 59-39';
console.log(frame(score)); // [10,7]
