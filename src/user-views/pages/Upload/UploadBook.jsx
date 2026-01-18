import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { uploadBookSchema } from '../Upload/validation/uploadBookValidation';
import './uploadBookStyle.css';


const FileInputs = ({ coverRef, fileRef }) => {
  const { setValue, watch, formState: { errors } } = useFormContext();
  const [coverPreview, setCoverPreview] = useState(null);

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file');
      return;
    }

    setValue('coverImage', file, { shouldValidate: true, shouldDirty: true });
    const previewUrl = URL.createObjectURL(file);
    setCoverPreview(previewUrl);
  };

  const handleBookFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) {
      alert('Only PDF or Word documents are allowed');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must not exceed 10 MB');
      return;
    }

    setValue('bookFile', file, { shouldValidate: true, shouldDirty: true });
  };

  useEffect(() => {
    return () => {
      if (coverPreview) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverPreview]);

  const bookFile = watch('bookFile');

  return (
    <>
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
          <div className="error-message">{errors.coverImage?.message}</div>
        )}
      </div>

      <div className="form-group">
        <label>Book File (PDF or Word)</label>
        <div
          className="file-upload-container"
          onClick={() => fileRef.current?.click()}
        >
          <div className="file-upload-box">
            {bookFile ? (
              <div className="file-info">
                <span className="file-name">{bookFile.name}</span>
                <span className="file-size">
                  {(bookFile.size / 1024 / 1024).toFixed(2)} MB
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
          <div className="error-message">{errors.bookFile?.message}</div>
        )}
      </div>
    </>
  );
};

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

  const methods = useForm({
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

  const {
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    register,
    watch,
  } = methods;

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1400)); 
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

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="upload-book-form" noValidate>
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
                {bookTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
              {errors.bookType && (
                <div className="error-message">{errors.bookType.message}</div>
              )}
            </div>

            <FileInputs coverRef={coverRef} fileRef={fileRef} />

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
                disabled={!isValid || isSubmitting}
              >
                {isSubmitting ? 'Uploading...' : 'Upload Book'}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate('/home')}
                disabled={isSubmitting}
              >
                Cancel
              </button>
            </div>
          </form>
        </FormProvider>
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