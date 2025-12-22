import React, { Suspense, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import "./styles/app.css";
import { GuestOnly } from "./guards/GuestOnly";
import { RequireAuth } from "./guards/RequireAuth";
import DevSeedAccounts from "./components/DevSeedAccounts";
import { Toaster } from "react-hot-toast";


const UserProfile = React.lazy(() => import("./user-views/pages/User/UserProfile"));
const Register = React.lazy(() => import("./user-views/pages/Auth/registerPage/RegisterPage"));
const Login = React.lazy(() => import("./user-views/pages/Auth/loginPage/LoginPage"));
const Home = React.lazy(() => import("./user-views/pages/Home/HomePage"));
const SavedBooks = React.lazy(() => import("./user-views/pages/Books/savedBooks/SavedBooksPage"));
const ReadBook = React.lazy(() => import("./user-views/pages/Books/readBooks/ReadBookPage"));
const About = React.lazy(() => import("./user-views/pages/About/AboutPage"));
const Buy = React.lazy(() => import("./payments/buyPages/BuyPage"));
const Visa = React.lazy(() => import("./payments/visaPaymentsPages/VisaPaymentPage"));
const MasterCard = React.lazy(() => import("./payments/mastercardPaymentPages/MasterCardPaymentPage"));
const Vodafone = React.lazy(() => import("./payments/vodafonePaymentsPages/VodafonePaymentPage"));
const UploadBook = React.lazy(() => import("./user-views/pages/Upload/UploadBook"));
const BrowseAuthors = React.lazy(() => import("./user-views/pages/BrowseAuthors/BrowseAuthors"));
const AuthorWorks = React.lazy(() => import("./user-views/pages/AuthorWorks/AuthorWorks"));
const BookDetail = React.lazy(() => import("./user-views/pages/BookDetail/BookDetail"));
const Contact = React.lazy(() => import("./user-views/pages/ContactUs/ContactUs"));
const MyBooks = React.lazy(() => import("./user-views/pages/MyBooks/MyBooks"));
const ForgetPassword = React.lazy(() => import("./user-views/pages/Auth/ForgetPassword/ForgetPassword"));
const OTP = React.lazy(() => import("./user-views/pages/Auth/OTPVerification/OTPVerification"));
const ResetPassword = React.lazy(() => import("./user-views/pages/Auth/ResetPassword/ResetPassword"));

const DashboardAssistants = React.lazy(() => import("./assistants/pages/dashbaords/DashboardAssistants"));
const Requests = React.lazy(() => import("./assistants/pages/Request/Requests"));
const ReviewBook = React.lazy(() => import("./assistants/pages/DetailBook/BookDetailBeforeAdventure"));

const AdminDashboard = React.lazy(() => import("./admin/pages/dashboardAdmin/dashboardAdmin"));
const CreateAccount = React.lazy(() => import("./admin/pages/createAccount/CreateAccount"));
const ManageAssistants = React.lazy(() => import("./admin/pages/ManageAssistants/ManageAssistants"));
const AcceptedBooks = React.lazy(() => import("./admin/pages/acceptedBooks/ManageAcceptedBooks"));
const RejectedBooks = React.lazy(() => import("./admin/pages/rejectedBooks/ManageRejectedBooks"));
const ManageUsers = React.lazy(() => import("./admin/pages/ManageUsers/ManageUsers"));
const ManageAuthors = React.lazy(() => import("./admin/pages/ManageAuthors/ManageAuthors"));


const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="loading-spinner" />
  </div>
);


function AnimatedRoutes() {
  const location = useLocation();
  const nodeRef = useRef(null);

  return (
    <TransitionGroup component={null}>
      <CSSTransition
        key={location.pathname}
        nodeRef={nodeRef}
        timeout={300}
        classNames="fade"
        unmountOnExit
      >
        <div ref={nodeRef} className="page-transition-wrapper">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes location={location}>
              
              <Route path="/" element={<GuestOnly><Register /></GuestOnly>} />
              <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
              <Route path="/forgot-password" element={<GuestOnly><ForgetPassword /></GuestOnly>} />
              <Route path="/verify-otp" element={<GuestOnly><OTP /></GuestOnly>} />
              <Route path="/reset-password" element={<GuestOnly><ResetPassword /></GuestOnly>} />

              <Route path="/home" element={<Home />} />

              <Route element={<RequireAuth allowedRoles={["user","assistant","admin"]} />}>
                <Route path="/booksaved" element={<SavedBooks />} />
                <Route path="/readbook" element={<ReadBook />} />
                <Route path="/buy" element={<Buy />} />
                <Route path="/visa-payment" element={<Visa />} />
                <Route path="/mastercard-payment" element={<MasterCard />} />
                <Route path="/vodafone-payment" element={<Vodafone />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/about" element={<About />} />
                <Route path="/upload-book" element={<UploadBook />} />
                <Route path="/browse-authors" element={<BrowseAuthors />} />
                <Route path="/author/:authorId" element={<AuthorWorks />} />
                <Route path="/book/:bookId" element={<BookDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/my-books" element={<MyBooks />} />
              </Route>

              {/* ---------- Assistant ---------- */}
              <Route element={<RequireAuth allowedRoles={["assistant","admin"]} />}>
                <Route path="/Dashboard-assistants" element={<DashboardAssistants />} />
                <Route path="/Requests" element={<Requests />} />
                <Route path="/bookDetail/:id" element={<ReviewBook />} />
              </Route>

              <Route element={<RequireAuth allowedRoles={["admin"]} />}>
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/admin-create-account" element={<CreateAccount />} />
                <Route path="/admin-manage-assistants" element={<ManageAssistants />} />
                <Route path="/admin-manage-books" element={<AcceptedBooks />} />
                <Route path="/admin-manage-rejected-books" element={<RejectedBooks />} />
                <Route path="/admin-manage-users" element={<ManageUsers />} />
                <Route path="/admin-manage-authors" element={<ManageAuthors />} />
              </Route>

            </Routes>
          </Suspense>
        </div>
      </CSSTransition>
    </TransitionGroup>
  );
}



function Layout() {
  const location = useLocation();
  const hideLayout = ["/", "/login", "/forgot-password", "/verify-otp", "/reset-password"]
    .includes(location.pathname);

  return (
    <div className="app-container">
      {!hideLayout && <Navbar />}
      <div className="content-wrap">
        <AnimatedRoutes />
      </div>
      {!hideLayout && <Footer />}
      <Toaster position="top-center" />
      {process.env.NODE_ENV === "development" && <DevSeedAccounts />}
    </div>
  );
}


export default function App() {
  return <Layout />;
}
