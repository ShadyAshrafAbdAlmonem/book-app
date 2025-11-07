import React, { Suspense, useRef } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
  matchPath,
} from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import "./styles/app.css";
import { AuthProvider } from "./contexts/AuthContext";
import { GuestOnly } from "./guards/GuestOnly";
import { RequireAuth } from "./guards/RequireAuth";
import DevSeedAccounts from "./components/DevSeedAccounts";
import { Toaster } from "react-hot-toast";

const UserProfile = React.lazy(() => import("./pages/User/UserProfile"));
const FirstComponent = React.lazy(() => import("./pages/Auth/RegisterPage"));
const LoginComponent = React.lazy(() => import("./pages/Auth/LoginPage"));
const HomeComponent = React.lazy(() => import("./pages/Home/HomePage"));
const BookSavedComponent = React.lazy(() =>
  import("./pages/Books/SavedBooksPage")
);
const ReadBookComponent = React.lazy(() =>
  import("./pages/Books/ReadBookPage")
);
const AboutPage = React.lazy(() => import("./pages/About/AboutPage"));
const BuyPage = React.lazy(() => import("./payments/BuyPage"));
const VisaPaymentPage = React.lazy(() => import("./payments/VisaPaymentPage"));
const MasterCardPaymentPage = React.lazy(() =>
  import("./payments/MasterCardPaymentPage")
);
const VodafonePaymentPage = React.lazy(() =>
  import("./payments/VodafonePaymentPage")
);
const UploadBook = React.lazy(() => import("./pages/Upload/UploadBook"));
const OtherUserProfile = React.lazy(() =>
  import("./pages/UserProfile/OtherUserProfile")
);
const BrowseAuthors = React.lazy(() =>
  import("./pages/BrowseAuthors/BrowseAuthors")
);
const AuthorWorks = React.lazy(() => import("./pages/AuthorWorks/AuthorWorks"));
const BookDetail = React.lazy(() => import("./pages/BookDetail/BookDetail"));
const ContactUs = React.lazy(() => import("./pages/ContactUs/ContactUs"));
const MyBooks = React.lazy(() => import("./pages/MyBooks/MyBooks"));
const ForgetPassword = React.lazy(() =>
  import("./pages/Auth/ForgetPassword/ForgetPassword")
);
const OTPVerification = React.lazy(() =>
  import("./pages/Auth/OTPVerification/OTPVerification")
);
const ResetPassword = React.lazy(() =>
  import("./pages/Auth/ResetPassword/ResetPassword")
);
const DashboardAssistants = React.lazy(() =>
  import("./assistants/dashbaords/DashboardAssistants")
);
const Requests = React.lazy(() => import("./assistants/Request/Requests"));
const BookDetailBeforeAdventure = React.lazy(() =>
  import("./assistants/DetailBook/BookDetailBeforeAdventure")
);
const DashboardAdmin = React.lazy(() =>
  import("./admin/dashboardAdmin/dashboardAdmin")
);
const CreateAccount = React.lazy(() =>
  import("./admin/createAccount/CreateAccount")
);
const ManageAssistants = React.lazy(() =>
  import("./admin/ManageAssistants/ManageAssistants")
);
const ManageAcceptedBooks = React.lazy(() =>
  import("./admin/acceptedBooks/ManageAcceptedBooks")
);
const ManageRejectedBooks = React.lazy(() =>
  import("./admin/rejectedBooks/ManageRejectedBooks")
);
const ManageUsers = React.lazy(() => import("./admin/ManageUsers/ManageUsers"));
const ManageAuthors = React.lazy(() =>
  import("./admin/ManageAuthors/ManageAuthors")
);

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
  { path: "/admin-manage-users", component: ManageUsers, roles: ["admin"] },
  { path: "/admin-manage-authors", component: ManageAuthors, roles: ["admin"] },
];

function AnimatedRoutes() {
  const location = useLocation();
  const nodeRefs = useRef(new Map());

  return (
    <TransitionGroup component={null}>
      {routeConfig.map(({ path, component: Component, guestOnly, roles }) => {
        const nodeRef = nodeRefs.current.get(path) || React.createRef();
        nodeRefs.current.set(path, nodeRef);

        const match = matchPath({ path, end: true }, location.pathname);
        if (!match) return null;

        return (
          <CSSTransition
            key={location.pathname}
            classNames="fade"
            timeout={300}
            nodeRef={nodeRef}
            unmountOnExit
          >
            <div ref={nodeRef}>
              <Suspense fallback={<LoadingSpinner />}>
                <Routes location={location}>
                  {guestOnly ? (
                    <Route
                      path={path}
                      element={
                        <GuestOnly>
                          <Component />
                        </GuestOnly>
                      }
                    />
                  ) : roles ? (
                    <Route
                      path={path}
                      element={
                        <RequireAuth allowedRoles={roles}>
                          <Component />
                        </RequireAuth>
                      }
                    />
                  ) : (
                    <Route path={path} element={<Component />} />
                  )}
                </Routes>
              </Suspense>
            </div>
          </CSSTransition>
        );
      })}
    </TransitionGroup>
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
      {process.env.NODE_ENV === "development" && <DevSeedAccounts />}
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
