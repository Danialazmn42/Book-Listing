const BookCard = ({ book }) => (
  <div className="book-card">
    <img
      src={`https://raw.githubusercontent.com/benoitvallon/100-best-books/master/${book.imageLink}`}
      alt={book.title}
      className="book-img"
    />
    <h3>{book.title}</h3>
    <p><b>Author:</b> {book.author}</p>
    <p><b>Country:</b> {book.country}</p>
    <p><b>Language:</b> {book.language}</p>
    <p><b>Pages:</b> {book.pages}</p>
    <p><b>Year:</b> {book.year}</p>
    <a href={book.link} target="_blank" rel="noopener noreferrer" className="read-more">
      📖 Read More
    </a>
  </div>
);

export default BookCard;
