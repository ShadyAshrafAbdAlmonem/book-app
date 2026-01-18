import React, { Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import "./styles/app.css";
import { AuthProvider } from "./contexts/AuthContext";
import { GuestOnly } from "./guards/GuestOnly";
import { RequireAuth } from "./guards/RequireAuth";
import DevSeedAccounts from "./components/DevSeedAccounts";
import { Toaster } from "react-hot-toast";

const UserProfile = React.lazy(() => import("./user-views/pages/User/UserProfile"));
const FirstComponent = React.lazy(() => import("./user-views/pages/Auth/registerPage/RegisterPage"));
const LoginComponent = React.lazy(() => import("./user-views/pages/Auth/loginPage/LoginPage"));
const HomeComponent = React.lazy(() => import("./user-views/pages/Home/HomePage"));
const BookSavedComponent = React.lazy(() =>
  import("./user-views/pages/Books/savedBooks/SavedBooksPage")
);
const ReadBookComponent = React.lazy(() =>
  import("./user-views/pages/Books/readBooks/ReadBookPage")
);
const AboutPage = React.lazy(() => import("./user-views/pages/About/AboutPage"));
const BuyPage = React.lazy(() => import("./payments/buyPages/BuyPage"));
const VisaPaymentPage = React.lazy(() => import("./payments/visaPaymentsPages/VisaPaymentPage"));
const MasterCardPaymentPage = React.lazy(() =>
  import("./payments/mastercardPaymentPages/MasterCardPaymentPage")
);
const VodafonePaymentPage = React.lazy(() =>
  import("./payments/vodafonePaymentsPages/VodafonePaymentPage")
);
const UploadBook = React.lazy(() => import("./user-views/pages/Upload/UploadBook"));
const OtherUserProfile = React.lazy(() =>
  import("./user-views/pages/UserProfile/OtherUserProfile")
);
const BrowseAuthors = React.lazy(() =>
  import("./user-views/pages/BrowseAuthors/BrowseAuthors")
);
const AuthorWorks = React.lazy(() => import("./user-views/pages/AuthorWorks/AuthorWorks"));
const BookDetail = React.lazy(() => import("./user-views/pages/BookDetail/BookDetail"));
const ContactUs = React.lazy(() => import("./user-views/pages/ContactUs/ContactUs"));
const MyBooks = React.lazy(() => import("./user-views/pages/MyBooks/MyBooks"));
const ForgetPassword = React.lazy(() =>
  import("./user-views/pages/Auth/ForgetPassword/ForgetPassword")
);
const OTPVerification = React.lazy(() =>
  import("./user-views/pages/Auth/OTPVerification/OTPVerification")
);
const ResetPassword = React.lazy(() =>
  import("./user-views/pages/Auth/ResetPassword/ResetPassword")
);
const DashboardAssistants = React.lazy(() =>
  import("./assistants/pages/dashbaords/DashboardAssistants")
);
const Requests = React.lazy(() => import("./assistants/pages/Request/Requests"));
const BookDetailBeforeAdventure = React.lazy(() =>
  import("./assistants/pages/DetailBook/BookDetailBeforeAdventure")
);
const DashboardAdmin = React.lazy(() =>
  import("./admin/pages/dashboardAdmin/dashboardAdmin")
);
const CreateAccount = React.lazy(() =>
  import("./admin/pages/createAccount/CreateAccount")
);
const ManageAssistants = React.lazy(() =>
  import("./admin/pages/ManageAssistants/ManageAssistants")
);
const ManageAcceptedBooks = React.lazy(() =>
  import("./admin/pages/acceptedBooks/ManageAcceptedBooks")
);
const ManageRejectedBooks = React.lazy(() =>
  import("./admin/pages/rejectedBooks/ManageRejectedBooks")
);
const ManageUsers = React.lazy(() => import("./admin/pages/ManageUsers/ManageUsers"));
const ManageAuthors = React.lazy(() =>
  import("./admin/pages/ManageAuthors/ManageAuthors")
);

const NotFound = React.lazy(() => import("./user-views/pages/NotFound/NotFound"));

const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="loading-spinner"></div>
  </div>
);

const routeConfig = [
  { path: "/", component: FirstComponent, guestOnly: true },
  { path: "/login", component: LoginComponent, guestOnly: true },
  { path: "/forgot-password", component: ForgetPassword, guestOnly: true },
  { path: "/verify-otp", component: OTPVerification, guestOnly: true },
  { path: "/reset-password", component: ResetPassword, guestOnly: true },

  {
    path: "/home",
    component: HomeComponent,
  },
  {
    path: "/booksaved",
    component: BookSavedComponent,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/readbook",
    component: ReadBookComponent,
    roles: ["user", "assistant", "admin"],
  },
  { path: "/buy", component: BuyPage, roles: ["user", "assistant", "admin"] },
  {
    path: "/visa-payment",
    component: VisaPaymentPage,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/mastercard-payment",
    component: MasterCardPaymentPage,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/vodafone-payment",
    component: VodafonePaymentPage,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/profile",
    component: UserProfile,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/about",
    component: AboutPage,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/upload-book",
    component: UploadBook,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/browse-authors",
    component: BrowseAuthors,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/user/:userId",
    component: OtherUserProfile,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/author/:authorId",
    component: AuthorWorks,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/book/:bookId",
    component: BookDetail,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/contact",
    component: ContactUs,
    roles: ["user", "assistant", "admin"],
  },
  {
    path: "/my-books",
    component: MyBooks,
    roles: ["user", "assistant", "admin"],
  },

  {
    path: "/bookDetail/:id",
    component: BookDetailBeforeAdventure,
    roles: ["assistant", "admin"],
  },
  { path: "/Requests", component: Requests, roles: ["assistant", "admin"] },
  {
    path: "/Dashboard-assistants",
    component: DashboardAssistants,
    roles: ["assistant", "admin"],
  },

  { path: "/admin-dashboard", component: DashboardAdmin, roles: ["admin"] },
  { path: "/admin-create-account", component: CreateAccount, roles: ["admin"] },
  {
    path: "/admin-manage-assistants",
    component: ManageAssistants,
    roles: ["admin"],
  },
  {
    path: "/admin-manage-books",
    component: ManageAcceptedBooks,
    roles: ["admin"],
  },
  {
    path: "/admin-manage-rejected-books",
    component: ManageRejectedBooks,
    roles: ["admin"],
  },
  {
    path: "*",
    component: NotFound,
    role: ["user", "assistant", "admin"]
  },
  { path: "/admin-manage-users", component: ManageUsers, roles: ["admin"] },
  { path: "/admin-manage-authors", component: ManageAuthors, roles: ["admin"] },
];

function AnimatedRoutes() {
  const location = useLocation();
  
  console.log("Current location:", location.pathname);

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes location={location}>
        {routeConfig.map(({ path, component: Component, guestOnly, roles }) => {
          if (guestOnly) {
            return (
              <Route
                key={path}
                path={path}
                element={
                  <GuestOnly>
                    <Component />
                  </GuestOnly>
                }
              />
            );
          }
          
          if (roles) {
            return (
              <Route
                key={path}
                path={path}
                element={
                  <RequireAuth allowedRoles={roles}>
                    <Component />
                  </RequireAuth>
                }
              />
            );
          }
          
          return <Route key={path} path={path} element={<Component />} />;
        })}
      </Routes>
    </Suspense>
  );
}

function Layout() {
  const location = useLocation();

  const noNavbarFooterPaths = [
    "/login",
    "/",
    "/forgot-password",
    "/verify-otp",
    "/reset-password",
  ];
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
      <Toaster position="top-center" />
      {process.env.REACT_APP_SHOW_DEMO_ACCOUNTS === "true" && <DevSeedAccounts />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Layout />
    </AuthProvider>
  );
}

export default App;