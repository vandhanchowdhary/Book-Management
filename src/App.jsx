import BookList from "./components/BookList";
import { books } from "./utils/mockData";
import "./components/style.css";
import { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBooks, setFilteredBooks] = useState(books);

  function handleSearch() {
    if (searchTerm.trim() === "") {
      alert("Please enter a search term.");
      return;
    }

    const filteredBook = books.filter(
      (book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredBooks(filteredBook);

    if (filteredBook.length === 0) {
      alert("No books found matching your search criteria.");
    }
    setSearchTerm("");
  }

  function handleClear() {
    const inputField = document.getElementById("search");
    inputField.value = "";

    setSearchTerm("");
    setFilteredBooks(books);
  }

  return (
    <>
      <div className="search-bar">
        <input
          type="text"
          id="search"
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          placeholder="Search with book title, author "
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
        <button className="clear-button" onClick={handleClear}>
          Clear
        </button>
      </div>
      <BookList booksData={filteredBooks} />
    </>
  );
}

export default App;
