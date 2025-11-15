const book = {
  title: '1984',
  author: 'George Orwell',
  year: 1949,
};

book.genre = 'dystopian novel';
delete book.year;

console.log(book);
