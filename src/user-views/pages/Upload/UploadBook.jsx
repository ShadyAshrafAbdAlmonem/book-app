import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { uploadBookSchema } from  '../Upload/validation/uploadBookValidation'
import { useFileHandlers  } from  '../Upload/hooks/useFileHandlers'
import './uploadBookStyle.css';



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
  { id: 'children', name: 'Children' },
];


const UploadBook = () => {
  const navigate = useNavigate();
  const coverRef = useRef(null);
  const fileRef = useRef(null);
  const [showDialog, setShowDialog] = useState(false);

const {
  register,
  handleSubmit,
  formState: { errors, isValid },
  watch,
} = useForm({
  resolver: yupResolver(uploadBookSchema), 
  mode: 'onTouched',
  defaultValues: {
    bookName: '',
    bookType: '',
    authorEmail: '',
    phoneNumber: '',
    coverImage: null,
    bookFile: null,
  },
});

  const { handleCoverChange, handleBookFileChange, coverPreview } = useFileHandlers();

  const onSubmit = (data) => {
    console.log('Book uploaded →', data);
    setShowDialog(true);
  };

  const closeDialog = () => {
    setShowDialog(false);
    navigate('/home');
  };

  return (
    <div className="upload-book-container page-container">
      <div className="upload-book-card">
        <h1>Upload Your Book</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="upload-book-form">
          <div className="form-group">
            <label htmlFor="bookName">Book Name</label>
            <input
              id="bookName"
              {...register('bookName')}
              placeholder="Enter the name of your book"
              className={errors.bookName ? 'input-error' : ''}
            />
            {errors.bookName && (
              <div className="error-message">{errors.bookName.message}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="bookType">Book Type</label>
            <select
              id="bookType"
              {...register('bookType')}
              className={errors.bookType ? 'input-error' : ''}
            >
              <option value="">Select a book type</option>
              {bookTypes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            {errors.bookType && (
              <div className="error-message">{errors.bookType.message}</div>
            )}
          </div>

          <div className="form-group">
            <label>Cover Image</label>
            <div
              className="file-upload-container"
              onClick={() => coverRef.current?.click()}
            >
              {coverPreview ? (
                <div className="image-preview">
                  <img
                    src={coverPreview}
                    alt="Cover preview"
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
                ref={coverRef}
                accept="image/*"
                className="hidden-file-input"
                onChange={handleCoverChange}
              />
            </div>
            {errors.coverImage && (
              <div className="error-message">{errors.coverImage.message}</div>
            )}
          </div>

          <div className="form-group">
            <label>Book File (PDF or Word)</label>
            <div
              className="file-upload-container"
              onClick={() => fileRef.current?.click()}
            >
              <div className="file-upload-box">
                {watch('bookFile') ? (
                  <div className="file-info">
                    <span className="file-name">{watch('bookFile').name}</span>
                    <span className="file-size">
                      {(watch('bookFile').size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                ) : (
                  <div className="upload-placeholder">
                    <span>Click to upload book file</span>
                    <p className="file-requirements">
                      PDF or Word files, up to 10 MB
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileRef}
                  accept=".pdf,.doc,.docx"
                  className="hidden-file-input"
                  onChange={handleBookFileChange}
                />
              </div>
            </div>
            {errors.bookFile && (
              <div className="error-message">{errors.bookFile.message}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="authorEmail">Your Email</label>
            <input
              id="authorEmail"
              type="email"
              {...register('authorEmail')}
              placeholder="Enter your email address"
              className={errors.authorEmail ? 'input-error' : ''}
            />
            {errors.authorEmail && (
              <div className="error-message">{errors.authorEmail.message}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              id="phoneNumber"
              type="tel"
              {...register('phoneNumber')}
              placeholder="Enter your phone number"
              className={errors.phoneNumber ? 'input-error' : ''}
            />
            {errors.phoneNumber && (
              <div className="error-message">{errors.phoneNumber.message}</div>
            )}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={!isValid}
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
              <button className="btn-primary" onClick={closeDialog}>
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