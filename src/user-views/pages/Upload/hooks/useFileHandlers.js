import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

export const useFileHandlers = () => {
  const { setValue, setError, clearErrors } = useFormContext();
  const [coverPreview, setCoverPreview] = useState(null);

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('coverImage', { message: 'Please select an image file' });
      return;
    }

    clearErrors('coverImage');
    setValue('coverImage', file, { shouldValidate: true });
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleBookFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed =
      file.type === 'application/pdf' ||
      file.type === 'application/msword' ||
      file.type ===
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    if (!allowed) {
      setError('bookFile', { message: 'Please select a PDF or Word file' });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('bookFile', { message: 'File size exceeds 10 MB' });
      return;
    }

    clearErrors('bookFile');
    setValue('bookFile', file, { shouldValidate: true });
  };

  return {
    handleCoverChange,
    handleBookFileChange,
    coverPreview,
  };
};