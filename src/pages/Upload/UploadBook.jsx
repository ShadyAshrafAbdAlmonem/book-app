import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './uploadBookStyle.css';

const UploadBook = () => {
  const navigate = useNavigate();
  const coverImageRef = useRef(null);
  const bookFileRef = useRef(null);
  
  const [bookData, setBookData] = useState({
    bookName: '',
    bookType: '',
    authorEmail: '',
    phoneNumber: '',
    coverImage: null,
    coverImagePreview: null,
    bookFile: null,
    bookFileName: ''
  });

  const [formErrors, setFormErrors] = useState({
    bookName: '',
    bookType: '',
    authorEmail: '',
    phoneNumber: '',
    coverImage: '',
    bookFile: ''
  });

  const [touchedFields, setTouchedFields] = useState({
    bookName: false,
    bookType: false,
    authorEmail: false,
    phoneNumber: false,
    coverImage: false,
    bookFile: false
  });

  const [isFormValid, setIsFormValid] = useState(false);
  
  const [showDialog, setShowDialog] = useState(false);

  const bookTypes = [
    { id: 'fiction', name: 'Fiction' },
    { id: 'non-fiction', name: 'Non-Fiction' },
    { id: 'science', name: 'Science' },
    { id: 'biography', name: 'Biography' },
    { id: 'fantasy', name: 'Fantasy' },
    { id: 'mystery', name: 'Mystery' },
    { id: 'romance', name: 'Romance' },
    { id: 'history', name: 'History' },
    { id: 'self-help', name: 'Self-Help' },
    { id: 'children', name: 'Children' }
  ];

  useEffect(() => {
    validateForm();
  }, [bookData, touchedFields]);

  const validateForm = () => {
    const errors = {
      bookName: touchedFields.bookName && !bookData.bookName ? 'Book name is required' : '',
      bookType: touchedFields.bookType && !bookData.bookType ? 'Book type is required' : '',
      authorEmail: touchedFields.authorEmail ? 
        (!bookData.authorEmail ? 'Email is required' : 
         !/\S+@\S+\.\S+/.test(bookData.authorEmail) ? 'Email is invalid' : '') : '',
      phoneNumber: touchedFields.phoneNumber ? 
        (!bookData.phoneNumber ? 'Phone number is required' : 
         !/^\d{10,}$/.test(bookData.phoneNumber.replace(/\D/g, '')) ? 'Phone number is invalid (at least 10 digits)' : '') : '',
      coverImage: touchedFields.coverImage && !bookData.coverImage ? 'Cover image is required' : '',
      bookFile: touchedFields.bookFile && !bookData.bookFile ? 'Book file is required' : ''
    };

    setFormErrors(errors);
    
    const isValid = Object.values(errors).every(error => error === '') &&
                    bookData.bookName && bookData.bookType && bookData.authorEmail && 
                    bookData.phoneNumber && bookData.coverImage && bookData.bookFile;
    
    setIsFormValid(isValid);
    
    return isValid;
  };

  const handleBlur = (fieldName) => {
    setTouchedFields({
      ...touchedFields,
      [fieldName]: true
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookData({
      ...bookData,
      [name]: value
    });
  };

  const handleCoverImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.match('image.*')) {
        setFormErrors({
          ...formErrors,
          coverImage: 'Please select an image file for the cover'
        });
        return;
      }
      
      setBookData({
        ...bookData,
        coverImage: file,
        coverImagePreview: URL.createObjectURL(file)
      });
    }
    
    setTouchedFields({
      ...touchedFields,
      coverImage: true
    });
  };

  const handleBookFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.match('application/pdf') && 
          !file.type.match('application/msword') && 
          !file.type.match('application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
        setFormErrors({
          ...formErrors,
          bookFile: 'Please select a PDF or Word file for the book content'
        });
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        setFormErrors({
          ...formErrors,
          bookFile: 'File size exceeds 10MB limit'
        });
        return;
      }
      
      setBookData({
        ...bookData,
        bookFile: file,
        bookFileName: file.name
      });
    }
    
    setTouchedFields({
      ...touchedFields,
      bookFile: true
    });
  };

  const triggerCoverImageInput = () => {
    coverImageRef.current.click();
  };

  const triggerBookFileInput = () => {
    bookFileRef.current.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const allTouched = {
      bookName: true,
      bookType: true,
      authorEmail: true,
      phoneNumber: true,
      coverImage: true,
      bookFile: true
    };
    setTouchedFields(allTouched);
    
    if (!validateForm()) {
      return;
    }
    
    console.log("Book uploaded:", bookData);
    
    setShowDialog(true);
  };

  const closeDialogAndNavigate = () => {
    setShowDialog(false);
    navigate('/home');
  };

  return (
    <div className="upload-book-container page-container">
      <div className="upload-book-card">
        <h1>Upload Your Book</h1>
        
        <form onSubmit={handleSubmit} className="upload-book-form">
          <div className="form-group">
            <label htmlFor="bookName">Book Name</label>
            <input
              type="text"
              id="bookName"
              name="bookName"
              value={bookData.bookName}
              onChange={handleInputChange}
              onBlur={() => handleBlur('bookName')}
              placeholder="Enter the name of your book"
              className={formErrors.bookName ? 'input-error' : ''}
            />
            {formErrors.bookName && <div className="error-message">{formErrors.bookName}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="bookType">Book Type</label>
            <select
              id="bookType"
              name="bookType"
              value={bookData.bookType}
              onChange={handleInputChange}
              onBlur={() => handleBlur('bookType')}
              className={formErrors.bookType ? 'input-error' : ''}
            >
              <option value="">Select a book type</option>
              {bookTypes.map(type => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
            {formErrors.bookType && <div className="error-message">{formErrors.bookType}</div>}
          </div>
          
          <div className="form-group">
            <label>Cover Image</label>
            <div className="file-upload-container" onClick={triggerCoverImageInput}>
              {bookData.coverImagePreview ? (
                <div className="image-preview">
                  <img 
                    src={bookData.coverImagePreview} 
                    alt="Book Cover" 
                    className="cover-image-preview" 
                  />
                </div>
              ) : (
                <div className="upload-placeholder">
                  <span>Click to upload cover image</span>
                </div>
              )}
              <input
                type="file"
                ref={coverImageRef}
                onChange={handleCoverImageUpload}
                className="hidden-file-input"
                accept="image/*"
              />
            </div>
            {formErrors.coverImage && <div className="error-message">{formErrors.coverImage}</div>}
          </div>
          
          <div className="form-group">
            <label>Book File (PDF or Word)</label>
            <div className="file-upload-container" onClick={triggerBookFileInput}>
              <div className="file-upload-box">
                {bookData.bookFileName ? (
                  <div className="file-info">
                    <span className="file-name">{bookData.bookFileName}</span>
                    <span className="file-size">
                      {(bookData.bookFile.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                ) : (
                  <div className="upload-placeholder">
                    <span>Click to upload book file</span>
                    <p className="file-requirements">PDF or Word files, up to 10MB</p>
                  </div>
                )}
                <input
                  type="file"
                  ref={bookFileRef}
                  onChange={handleBookFileUpload}
                  className="hidden-file-input"
                  accept=".pdf,.doc,.docx"
                />
              </div>
            </div>
            {formErrors.bookFile && <div className="error-message">{formErrors.bookFile}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="authorEmail">Your Email</label>
            <input
              type="email"
              id="authorEmail"
              name="authorEmail"
              value={bookData.authorEmail}
              onChange={handleInputChange}
              onBlur={() => handleBlur('authorEmail')}
              placeholder="Enter your email address"
              className={formErrors.authorEmail ? 'input-error' : ''}
            />
            {formErrors.authorEmail && <div className="error-message">{formErrors.authorEmail}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={bookData.phoneNumber}
              onChange={handleInputChange}
              onBlur={() => handleBlur('phoneNumber')}
              placeholder="Enter your phone number"
              className={formErrors.phoneNumber ? 'input-error' : ''}
            />
            {formErrors.phoneNumber && <div className="error-message">{formErrors.phoneNumber}</div>}
          </div>
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-primary" 
              disabled={!isFormValid}
            >
              Upload Book
            </button>
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={() => navigate('/home')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
      
      {showDialog && (
        <div className="dialog-overlay">
          <div className="dialog-box">
            <h2>Submission Successful!</h2>
            <div className="dialog-content">
              <p>Your request has been sent to the owner.</p>
              <p>We will be connecting with you through your phone or email.</p>
            </div>
            <div className="dialog-actions">
              <button 
                className="btn-primary" 
                onClick={closeDialogAndNavigate}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadBook;
