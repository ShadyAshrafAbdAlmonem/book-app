import React from "react";
import { FaHeart, FaExclamationCircle } from "react-icons/fa";
import "./mainContentStyle.css";

const MainContentComponent = ({
  searchTerm,
  selectedTypeDropdown,
  filteredBooks,
  savedBooks,
  reportedBooks,
  onSearchChange,
  onTypeDropdownChange,
  onBookClick,
  onSaveBook,
  onReportBook,
  onViewSavedBooks
}) => {
  const bookTypes = [
    { value: "", label: "All Types" },
    { value: "economics", label: "Economics" },
    { value: "policy", label: "Policy" },
    { value: "religions", label: "Religions" }
  ];

  return (
    <div className="main-content-area">
      <h1>Book Search</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for a book by name..."
          value={searchTerm}
          onChange={onSearchChange}
          className="search-input"
        />
        <select
          value={selectedTypeDropdown}
          onChange={onTypeDropdownChange}
          className="custom-select"
        >
          {bookTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div key={book.id} className="book-item">
              <img
                src={book.img}
                alt={book.name}
                className="book-image"
                onClick={() => onBookClick(book)}
              />
              <p className="book-name">{book.name}</p>
              {book.price > 0 ? (
                <p className="book-price not-free">Not Free - ${book.price}</p>
              ) : (
                <p className="book-price free">Free</p>
              )}

              <div className="book-actions">
                <FaHeart
                  className={`save-icon ${savedBooks.some((b) => b.id === book.id) ? 'saved' : ''}`}
                  onClick={() =>
                    savedBooks.some((b) => b.id === book.id)
                      ? null
                      : onSaveBook(book)
                  }
                />
                <FaExclamationCircle
                  className={`report-icon ${reportedBooks.includes(book.id) ? 'reported' : ''}`}
                  onClick={() => onReportBook(book)}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="no-books-message">No books found.</p>
        )}
      </div>

      <div className="view-saved-books-container">
        <button className="view-saved-books-btn" onClick={onViewSavedBooks}>
          View Saved Books
        </button>
      </div>
    </div>
  );
};

export default MainContentComponent;
