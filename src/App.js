// App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';

// Updated imports with new paths
import FirstComponent from './pages/Auth/RegisterPage'; 
import LoginComponent from './pages/Auth/LoginPage'; 
import HomeComponent from './pages/Home/HomePage'; 
import BookSavedComponent from './pages/Books/SavedBooksPage'; 
import ReadBookComponent from './pages/Books/ReadBookPage'; 
import BuyPage from './payments/BuyPage';
import VisaPaymentPage from './payments/VisaPaymentPage';
import MasterCardPaymentPage from './payments/MasterCardPaymentPage';
import VodafonePaymentPage from './payments/VodafonePaymentPage';

import './styles/app.css';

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

function Layout() {
  const location = useLocation();
  
  const noNavbarFooterPaths = ['/login', '/']; 
  const shouldShowNavbarFooter = !noNavbarFooterPaths.includes(location.pathname);

  console.log("Current path:", location.pathname);
  console.log("Should show navbar/footer:", shouldShowNavbarFooter);

  return (
    // Remove inline styles from the app-container
    <div className="app-container">
      {shouldShowNavbarFooter && <Navbar />}
      {/* Remove inline styles from the content-wrap */}
      <div className="content-wrap"> 
        <AnimatedRoutes />
      </div>
      {shouldShowNavbarFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;