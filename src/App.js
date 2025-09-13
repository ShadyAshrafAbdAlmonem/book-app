import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

// Updated imports with new paths (assuming the refactored structure)
import FirstComponent from './pages/Auth/RegisterPage';  // Was './firstComponent'
import LoginComponent from './pages/Auth/LoginPage';     // Was './logInComponent'
import HomeComponent from './pages/Home/HomePage';       // Was './home'
import BookSavedComponent from './pages/Books/SavedBooksPage';  // Was './bookSavedComponent'
import ReadBookComponent from './pages/Books/ReadBookPage';     // Was './readbookcomponent'
import BuyPage from './payments/BuyPage';
import VisaPaymentPage from './payments/VisaPaymentPage';
import MasterCardPaymentPage from './payments/MasterCardPaymentPage';
import VodafonePaymentPage from './payments/VodafonePaymentPage';     // Was './VodafonePaymentComponent'

import './styles/app.css';  // Updated if you moved App.css to styles/

// Rest of your App.js remains the same...
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <TransitionGroup>
      <CSSTransition
        key={location.key}
        classNames="fade"
        timeout={300}
      >
        <Routes location={location}>
          <Route path="/" element={<FirstComponent />} />
          <Route path="/login" element={<LoginComponent />} />
          <Route path="/home" element={<HomeComponent />} />
          <Route path="/booksaved" element={<BookSavedComponent />} />
          <Route path="/readbook" element={<ReadBookComponent />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/visa-payment" element={<VisaPaymentPage />} />
          <Route path="/mastercard-payment" element={<MasterCardPaymentPage />} />
          <Route path="/vodafone-payment" element={<VodafonePaymentPage />} />
        </Routes>
      </CSSTransition>
    </TransitionGroup>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;