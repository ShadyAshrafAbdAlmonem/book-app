import * as yup from 'yup';

export const uploadBookSchema = yup.object({
  bookName: yup.string().required('Book name is required'),
  bookType: yup.string().required('Book type is required'),

  authorEmail: yup
    .string()
    .required('Email is required')
    .email('Email is invalid'),

  phoneNumber: yup
    .string()
    .required('Phone number is required')
    .test(
      'min-digits',
      'Phone number must contain at least 10 digits',
      (val) => /^\d{10,}$/.test((val || '').replace(/\D/g, ''))
    ),

  coverImage: yup.mixed().required('Cover image is required'),
  bookFile: yup.mixed().required('Book file is required'),
});