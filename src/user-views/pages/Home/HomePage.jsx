import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./homeStyle.css";
import { booksData } from "../../../constants/booksData";
import ReportDialogComponent from "../../components/dialogReport/ReportDialogComponent";
import FilterSidebarComponent from "../../components/filterBook/FilterSidebarComponent";
import MainContentComponent from "../../components/MainContent/MainContentComponent";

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
          <FilterSidebarComponent
            onTypeChange={handleTypeChange}
            selectedTypes={selectedTypes}
          />

          <MainContentComponent
            searchTerm={searchTerm}
            selectedTypeDropdown={selectedTypeDropdown}
            filteredBooks={filteredBooks}
            savedBooks={savedBooks}
            reportedBooks={reportedBooks}
            onSearchChange={handleSearch}
            onTypeDropdownChange={handleTypeDropdownChange}
            onBookClick={handleBookClick}
            onSaveBook={handleSaveBook}
            onReportBook={handleReportBook}
            onViewSavedBooks={handleViewSavedBooks}
          />
        </div>
      </div>

      <ReportDialogComponent
        isOpen={reportDialogOpen}
        onClose={handleExitReportDialog}
        onSubmit={handleReportSubmit}
        bookName={selectedBook?.name}
        reportReasons={reportReasons}
        onReasonChange={handleReportReasonChange}
      />

      {reportSubmitted && (
        <div className="report-submitted-notification">
          Your report has been submitted successfully!
        </div>
      )}
    </div>
  );
}
