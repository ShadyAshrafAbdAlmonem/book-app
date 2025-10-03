// App.js

import React, { Suspense } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import "./styles/app.css";

// Lazy loading all components
const UserProfile = React.lazy(() => import("./pages/User/UserProfile"));
const FirstComponent = React.lazy(() => import("./pages/Auth/RegisterPage"));
const LoginComponent = React.lazy(() => import("./pages/Auth/LoginPage"));
const HomeComponent = React.lazy(() => import("./pages/Home/HomePage"));
const BookSavedComponent = React.lazy(() => import("./pages/Books/SavedBooksPage"));
const ReadBookComponent = React.lazy(() => import("./pages/Books/ReadBookPage"));
const AboutPage = React.lazy(() => import("./pages/About/AboutPage"));
const BuyPage = React.lazy(() => import("./payments/BuyPage"));
const VisaPaymentPage = React.lazy(() => import("./payments/VisaPaymentPage"));
const MasterCardPaymentPage = React.lazy(() => import("./payments/MasterCardPaymentPage"));
const VodafonePaymentPage = React.lazy(() => import("./payments/VodafonePaymentPage"));
const UploadBook = React.lazy(() => import("./pages/Upload/UploadBook"));
const OtherUserProfile = React.lazy(() => import("./pages/UserProfile/OtherUserProfile"));
const BrowseAuthors = React.lazy(() => import("./pages/BrowseAuthors/BrowseAuthors"));
const AuthorWorks = React.lazy(() => import("./pages/AuthorWorks/AuthorWorks"));
const BookDetail = React.lazy(() => import("./pages/BookDetail/BookDetail"));
const ContactUs = React.lazy(() => import("./pages/ContactUs/ContactUs"));
const ForgetPassword = React.lazy(() => import("./pages/Auth/ForgetPassword/ForgetPassword"));
const OTPVerification = React.lazy(() => import("./pages/Auth/OTPVerification/OTPVerification"));
const ResetPassword = React.lazy(() => import("./pages/Auth/ResetPassword/ResetPassword"));
const DashboardAssistants = React.lazy(() => import("./assistants/dashbaords/DashboardAssistants"));
const Requests = React.lazy(() => import("./assistants/Request/Requests"));
const BookDetailBeforeAdventure = React.lazy(() => import("./assistants/DetailBook/BookDetailBeforeAdventure"));
const DashboardAdmin = React.lazy(() => import("./admin/dashboardAdmin/dashboardAdmin"));
const CreateAccount = React.lazy(() => import("./admin/createAccount/CreateAccount"));
const ManageAssistants = React.lazy(() => import("./admin/ManageAssistants/ManageAssistants"));
const ManageAcceptedBooks = React.lazy(() => import("./admin/acceptedBooks/ManageAcceptedBooks"));
const ManageRejectedBooks = React.lazy(() => import("./admin/rejectedBooks/ManageRejectedBooks"));
const ManageUsers = React.lazy(() => import("./admin/ManageUsers/ManageUsers"));
const ManageAuthors = React.lazy(() => import("./admin/ManageAuthors/ManageAuthors"));

// Loading component
const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="loading-spinner"></div>
  </div>
);

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <TransitionGroup>
      <CSSTransition key={location.key} classNames="fade" timeout={300}>
        <Routes location={location}>
          <Route path="/" element={
            <Suspense fallback={<LoadingSpinner />}>
              <FirstComponent />
            </Suspense>
          } />
          <Route path="/login" element={
            <Suspense fallback={<LoadingSpinner />}>
              <LoginComponent />
            </Suspense>
          } />
          <Route path="/home" element={
            <Suspense fallback={<LoadingSpinner />}>
              <HomeComponent />
            </Suspense>
          } />
          <Route path="/booksaved" element={
            <Suspense fallback={<LoadingSpinner />}>
              <BookSavedComponent />
            </Suspense>
          } />
          <Route path="/readbook" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ReadBookComponent />
            </Suspense>
          } />
          <Route path="/buy" element={
            <Suspense fallback={<LoadingSpinner />}>
              <BuyPage />
            </Suspense>
          } />
          <Route path="/visa-payment" element={
            <Suspense fallback={<LoadingSpinner />}>
              <VisaPaymentPage />
            </Suspense>
          } />
          <Route path="/mastercard-payment" element={
            <Suspense fallback={<LoadingSpinner />}>
              <MasterCardPaymentPage />
            </Suspense>
          } />
          <Route path="/vodafone-payment" element={
            <Suspense fallback={<LoadingSpinner />}>
              <VodafonePaymentPage />
            </Suspense>
          } />
          <Route path="/profile" element={
            <Suspense fallback={<LoadingSpinner />}>
              <UserProfile />
            </Suspense>
          } />
          <Route path="/about" element={
            <Suspense fallback={<LoadingSpinner />}>
              <AboutPage />
            </Suspense>
          } />
          <Route path="/upload-book" element={
            <Suspense fallback={<LoadingSpinner />}>
              <UploadBook />
            </Suspense>
          } />
          <Route path="/browse-authors" element={
            <Suspense fallback={<LoadingSpinner />}>
              <BrowseAuthors />
            </Suspense>
          } />
          <Route path="/user/:userId" element={
            <Suspense fallback={<LoadingSpinner />}>
              <OtherUserProfile />
            </Suspense>
          } />
          <Route path="/author/:authorId" element={
            <Suspense fallback={<LoadingSpinner />}>
              <AuthorWorks />
            </Suspense>
          } />
          <Route path="/book/:bookId" element={
            <Suspense fallback={<LoadingSpinner />}>
              <BookDetail />
            </Suspense>
          } />
          <Route path="/contact" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ContactUs />
            </Suspense>
          } />
          <Route path="/forgot-password" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ForgetPassword />
            </Suspense>
          } />
          <Route path="/verify-otp" element={
            <Suspense fallback={<LoadingSpinner />}>
              <OTPVerification />
            </Suspense>
          } />
          <Route path="/reset-password" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ResetPassword />
            </Suspense>
          } />
          <Route path="/Dashboard-assistants" element={
            <Suspense fallback={<LoadingSpinner />}>
              <DashboardAssistants />
            </Suspense>
          } />
          <Route path="/Requests" element={
            <Suspense fallback={<LoadingSpinner />}>
              <Requests />
            </Suspense>
          } />
          <Route path="/bookDetail/:id" element={
            <Suspense fallback={<LoadingSpinner />}>
              <BookDetailBeforeAdventure />
            </Suspense>
          } />
          <Route path="/admin-dashboard" element={
            <Suspense fallback={<LoadingSpinner />}>
              <DashboardAdmin />
            </Suspense>
          } />
          <Route path="/admin-create-account" element={
            <Suspense fallback={<LoadingSpinner />}>
              <CreateAccount />
            </Suspense>
          } />
          <Route path="/admin-manage-assistants" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ManageAssistants />
            </Suspense>
          } />
          <Route path="/admin-manage-books" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ManageAcceptedBooks />
            </Suspense>
          } />
          <Route path="/admin-manage-rejected-books" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ManageRejectedBooks />
            </Suspense>
          } />
          <Route path="/admin-manage-users" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ManageUsers />
            </Suspense>
          } />
          <Route path="/admin-manage-authors" element={
            <Suspense fallback={<LoadingSpinner />}>
              <ManageAuthors />
            </Suspense>
          } />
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
