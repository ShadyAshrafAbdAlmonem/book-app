import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const useAuth = () => {
  const { user, setUser } = useContext(AuthContext);
  const [error, setError] = useState('');

  const login = (email, password) => {
    if (email && password) {
      setUser({ email });
      return true;
    }
    setError('Please fill in both email and password');
    return false;
  };

  const register = (formData) => {
    const { name, email, password, confirmPassword } = formData;
    const complexPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/;
    const englishOnly = /^[A-Za-z0-9@._ ]*$/;

    if (!englishOnly.test(name) || !englishOnly.test(email)) {
      setError('Please use English letters only.');
      return false;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (!complexPasswordRegex.test(password)) {
      setError('Password must contain at least one uppercase, one lowercase, one number, and one special character.');
      return false;
    }
    setUser({ email, name });
    return true;
  };

  return { user, login, register, error, setError };
};

export default useAuth;