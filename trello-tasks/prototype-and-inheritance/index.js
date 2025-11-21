class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  info() {
    console.log(`Book "${this.title}" was written by ${this.author} in ${this.year} year.`);
  }
}

class EBook extends Book {
  static FILE_SIZE = '40 MB';

  constructor(...args) {
    super(...args);

    this.fileSize = EBook.FILE_SIZE;
  }

  download() {
    console.log(`Downloading book with size: ${this.fileSize}`);
  }
}

const book = new EBook('1984', 'Orwell', 1948);
console.log(book);
