// App.js

import React from "react";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { CSSTransition, TransitionGroup } from "react-transition-group";

import Navbar from "./components/navbar/Navbar";

import Footer from "./components/footer/Footer";

import UserProfile from "./pages/User/UserProfile";

// Updated imports with new paths

import FirstComponent from "./pages/Auth/RegisterPage";

import LoginComponent from "./pages/Auth/LoginPage";

import HomeComponent from "./pages/Home/HomePage";

import BookSavedComponent from "./pages/Books/SavedBooksPage";

import ReadBookComponent from "./pages/Books/ReadBookPage";

import AboutPage from './pages/About/AboutPage';

import BuyPage from "./payments/BuyPage";

import VisaPaymentPage from "./payments/VisaPaymentPage";

import MasterCardPaymentPage from "./payments/MasterCardPaymentPage";

import VodafonePaymentPage from "./payments/VodafonePaymentPage";

import UploadBook from './pages/Upload/UploadBook';

import OtherUserProfile from "./pages/UserProfile/OtherUserProfile"

import BrowseAuthors from './pages/BrowseAuthors/BrowseAuthors';

import AuthorWorks from './pages/AuthorWorks/AuthorWorks';

import BookDetail from './pages/BookDetail/BookDetail';

import ContactUs from './pages/ContactUs/ContactUs';

import ForgetPassword from './pages/Auth/ForgetPassword/ForgetPassword';

import OTPVerification from './pages/Auth/OTPVerification/OTPVerification';

import ResetPassword from './pages/Auth/ResetPassword/ResetPassword';

import DashboardAssistants  from './assistants/dashbaords/DashboardAssistants';

import Requests  from './assistants/Request/Requests';

import BookDetailBeforeAdventure  from './assistants/DetailBook/BookDetailBeforeAdventure';

import DashboardAdmin from './admin/dashboardAdmin/dashboardAdmin';

import CreateAccount  from './admin/createAccount/CreateAccount';

import ManageAssistants from './admin/ManageAssistants/ManageAssistants';

import ManageAcceptedBooks from './admin/acceptedBooks/ManageAcceptedBooks';

import ManageRejectedBooks from './admin/rejectedBooks/ManageRejectedBooks';

import ManageUsers from './admin/ManageUsers/ManageUsers';

import ManageAuthors from './admin/ManageAuthors/ManageAuthors';


import "./styles/app.css";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <TransitionGroup>
      <CSSTransition key={location.key} classNames="fade" timeout={300}>
        <Routes location={location}>
          <Route path="/" element={<FirstComponent />} />
          <Route path="/login" element={<LoginComponent />} />
          <Route path="/home" element={<HomeComponent />} />
          <Route path="/booksaved" element={<BookSavedComponent />} />
          <Route path="/readbook" element={<ReadBookComponent />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/visa-payment" element={<VisaPaymentPage />} />
          <Route
            path="/mastercard-payment"
            element={<MasterCardPaymentPage />}
          />
          <Route path="/vodafone-payment" element={<VodafonePaymentPage />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/upload-book" element={<UploadBook />} />
          <Route path="/browse-authors" element={<BrowseAuthors />} />
          <Route path="/user/:userId" element={<OtherUserProfile />} />
          <Route path="/author/:authorId" element={<AuthorWorks />} />
          <Route path="/book/:bookId" element={<BookDetail />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/forgot-password" element={<ForgetPassword />} />
          <Route path="/verify-otp" element={<OTPVerification />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/Dashboard-assistants" element={<DashboardAssistants />} />
          <Route path="/Requests" element={<Requests />} />
          <Route path="/bookDetail/:id" element={<BookDetailBeforeAdventure />} />
          <Route path="/admin-dashboard" element={<DashboardAdmin />} />
          <Route path="/admin-create-account" element={<CreateAccount />} />
          <Route path="/admin-manage-assistants" element={<ManageAssistants />} />
          <Route path="/admin-manage-books" element={<ManageAcceptedBooks />} />
          <Route path="/admin-manage-rejected-books" element={<ManageRejectedBooks />} />
          <Route path="/admin-manage-users" element={<ManageUsers />} />
          <Route path="/admin-manage-authors" element={<ManageAuthors />} />

        </Routes>
      </CSSTransition>
    </TransitionGroup>
  );
}

function Layout() {
  const location = useLocation();

  const noNavbarFooterPaths = ["/login", "/", "/forgot-password", "/verify-otp", "/reset-password"];
  const shouldShowNavbarFooter = !noNavbarFooterPaths.includes(
    location.pathname
  );

  console.log("Current path:", location.pathname); // Optional: Removed the second log for brevity

  return (
    <div className="app-container">
      {shouldShowNavbarFooter && <Navbar />}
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
