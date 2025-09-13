import { booksData } from '../constants/booksData';

const fetchBooks = async () => {
  // Mock API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(booksData), 500);
  });
};

export { fetchBooks };