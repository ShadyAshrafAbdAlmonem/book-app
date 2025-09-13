import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaExclamationCircle } from "react-icons/fa";
import "./homeStyle.css";
import { booksData } from "../../constants/booksData";

export default function HomeComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedTypeDropdown, setSelectedTypeDropdown] = useState("");
  const [filteredBooks, setFilteredBooks] = useState(booksData);
  const [savedBooks, setSavedBooks] = useState([]);
  const [reportedBooks, setReportedBooks] = useState([]);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [reportReasons, setReportReasons] = useState({
    religious: false,
    political: false,
    violence: false,
    foulLanguage: false,
    insulting: false,
    pornographic: false,
  });
  const [selectedBook, setSelectedBook] = useState(null);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    filterBooks(value, selectedTypes, selectedTypeDropdown);
  };

  const handleTypeChange = (e) => {
    const { value, checked } = e.target;
    let updatedTypes = [...selectedTypes];
    if (checked) {
      updatedTypes.push(value);
    } else {
      updatedTypes = updatedTypes.filter((type) => type !== value);
    }
    setSelectedTypes(updatedTypes);
    filterBooks(searchTerm, updatedTypes, selectedTypeDropdown);
  };

  const handleTypeDropdownChange = (e) => {
    const selectedType = e.target.value;
    setSelectedTypeDropdown(selectedType);
    filterBooks(searchTerm, selectedTypes, selectedType);
  };

  const filterBooks = (searchTerm, selectedTypes, selectedTypeDropdown) => {
    const filtered = booksData.filter(
      (book) =>
        book.name.toLowerCase().includes(searchTerm) &&
        (selectedTypes.length === 0 || selectedTypes.includes(book.type)) &&
        (selectedTypeDropdown === "" || book.type === selectedTypeDropdown)
    );
    setFilteredBooks(filtered);
  };

  const handleBookClick = (book) => {
    if (book.price > 0) {
      navigate("/buy", { state: { book } });
    } else {
      navigate("/readbook", { state: { book } });
    }
  };

  const handleSaveBook = (book) => {
    if (savedBooks.some((savedBook) => savedBook.id === book.id)) {
      alert(`${book.name} is already saved.`);
      return;
    }
    setSavedBooks((prevBooks) => [...prevBooks, book]);
  };

  const handleReportBook = (book) => {
    setSelectedBook(book);
    setReportDialogOpen(true);
  };

  const handleReportReasonChange = (e) => {
    const { name, checked } = e.target;
    setReportReasons((prevReasons) => ({
      ...prevReasons,
      [name]: checked,
    }));
  };

  const handleReportSubmit = () => {
    const reasons = Object.keys(reportReasons).filter(
      (key) => reportReasons[key]
    );
    if (reasons.length === 0) {
      alert("Please select at least one reason for reporting.");
      return;
    }

    setReportedBooks([...reportedBooks, selectedBook.id]);
    setReportSubmitted(true);
    setReportDialogOpen(false);
    setTimeout(() => {
      setReportSubmitted(false);
    }, 3000);
  };

  const handleExitReportDialog = () => {
    setReportDialogOpen(false);
    setReportReasons({
      religious: false,
      political: false,
      violence: false,
      foulLanguage: false,
      insulting: false,
      pornographic: false,
    });
  };

  const handleViewSavedBooks = () => {
    navigate("/booksaved", { state: { savedBooks } });
  };

return (
    <div className="home-page-container">
      <div className="home-content-wrapper">
        <div className="home-main-layout">
          {/* Sidebar */}
          <div className="sidebar">
            <h2>Filter by Type</h2>
            <div className="checkbox-container">
              <input
                type="checkbox"
                value="economics"
                onChange={handleTypeChange}
              />
              <label>Economics</label>
            </div>
            <div className="checkbox-container">
              <input
                type="checkbox"
                value="policy"
                onChange={handleTypeChange}
              />
              <label>Policy</label>
            </div>
            <div className="checkbox-container">
              <input
                type="checkbox"
                value="religions"
                onChange={handleTypeChange}
              />
              <label>Religions</label>
            </div>
          </div>

          {/* Main content area */}
          <div className="main-content-area">
            <h1>Book Search</h1>
            <div className="search-container">
              <input
                type="text"
                placeholder="Search for a book by name..."
                value={searchTerm}
                onChange={handleSearch}
                className="search-input"
              />
              <select
                value={selectedTypeDropdown}
                onChange={handleTypeDropdownChange}
                className="custom-select"
              >
                <option value="">All Types</option>
                <option value="economics">Economics</option>
                <option value="policy">Policy</option>
                <option value="religions">Religions</option>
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
                      onClick={() => handleBookClick(book)}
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
                            : handleSaveBook(book)
                        }
                      />
                      <FaExclamationCircle
                        className={`report-icon ${reportedBooks.includes(book.id) ? 'reported' : ''}`}
                        onClick={() => handleReportBook(book)}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-books-message">No books found.</p>
              )}
            </div>

            <div className="view-saved-books-container">
              <button className="view-saved-books-btn" onClick={handleViewSavedBooks}>
                View Saved Books
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Report Dialog */}
      {reportDialogOpen && (
        <div className="report-dialog-overlay">
          <div className="report-dialog">
            <h3>Report Book</h3>
            <p>Reason for Reporting "{selectedBook?.name}"</p>

            <div className="report-reason">
              <label>Contains religious incitement</label>
              <input
                type="checkbox"
                name="religious"
                checked={reportReasons.religious}
                onChange={handleReportReasonChange}
              />
            </div>
            <div className="report-reason">
              <label>Contains political incitement</label>
              <input
                type="checkbox"
                name="political"
                checked={reportReasons.political}
                onChange={handleReportReasonChange}
              />
            </div>
            <div className="report-reason">
              <label>Contains violence</label>
              <input
                type="checkbox"
                name="violence"
                checked={reportReasons.violence}
                onChange={handleReportReasonChange}
              />
            </div>
            <div className="report-reason">
              <label>Contains foul language</label>
              <input
                type="checkbox"
                name="foulLanguage"
                checked={reportReasons.foulLanguage}
                onChange={handleReportReasonChange}
              />
            </div>
            <div className="report-reason">
              <label>Contains insulting words</label>
              <input
                type="checkbox"
                name="insulting"
                checked={reportReasons.insulting}
                onChange={handleReportReasonChange}
              />
            </div>
            <div className="report-reason">
              <label>Contains pornographic words</label>
              <input
                type="checkbox"
                name="pornographic"
                checked={reportReasons.pornographic}
                onChange={handleReportReasonChange}
              />
            </div>

            <div className="report-dialog-actions">
              <button className="cancel-btn" onClick={handleExitReportDialog}>Cancel</button>
              <button className="submit-btn" onClick={handleReportSubmit}>Submit</button>
            </div>
          </div>
        </div>
      )}

      {/* Report Submitted Notification */}
      {reportSubmitted && (
        <div className="report-submitted-notification">
          Your report has been submitted successfully!
        </div>
      )}
    </div>
  );
}
