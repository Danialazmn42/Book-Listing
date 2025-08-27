import React, { useEffect, useState } from "react";
import BookCard from "./components/BookCard";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";
import "./styles.css";

const App = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    country: "",
    language: "",
    pageRange: "",
    century: ""
  });
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  useEffect(() => {
    fetch("/books.json")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setFilteredBooks(data);
      });
  }, []);

  useEffect(() => {
    let temp = books;

    if (search) {
      temp = temp.filter(
        (book) =>
          book.title.toLowerCase().includes(search.toLowerCase()) ||
          book.author.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filters.country) temp = temp.filter((book) => book.country === filters.country);
    if (filters.language) temp = temp.filter((book) => book.language === filters.language);

    if (filters.pageRange) {
      const [min, max] = filters.pageRange.split("-").map(Number);
      temp = temp.filter((book) => book.pages >= min && book.pages <= max);
    }

    if (filters.century) {
      const [start, end] = filters.century.split("-").map(Number);
      temp = temp.filter((book) => book.year >= start && book.year <= end);
    }

    setFilteredBooks(temp);
    setCurrentPage(1);
  }, [search, filters, books]);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirst, indexOfLast);

  return (
    <div className="container">
      <h1>📚 Book Explorer</h1>

      <input
        type="text"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      <Filters filters={filters} setFilters={setFilters} books={books} />

      <div className="book-list">
        {currentBooks.map((book, i) => (
          <BookCard key={i} book={book} />
        ))}
      </div>

      <Pagination
        totalItems={filteredBooks.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setItemsPerPage={setItemsPerPage}
      />
    </div>
  );
};

export default App;
