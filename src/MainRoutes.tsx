import { createBrowserRouter, RouterProvider } from "react-router";
import { lazy, Suspense } from "react";
import AllUsers from "./components/Admin/ManageAllUsers";
import CheckoutForm from "./components/CheckoutForm";
import Analytics from "./screens/MyProfile/Components/Analytics";
import CouponsSection from "./components/Admin/CouponsSection/Index";
import AddCoupon from "./components/Admin/CouponsSection/AddCoupon";
import EditCoupon from "./components/Admin/CouponsSection/EditCoupon";
import BumpPayment from "./screens/MyListing/Components/BumpPayment";
import EditPost from "./screens/AddPost/EditPost";

const RootLayout = lazy(() => import("./layouts/RootLayout/RootLayout"));
const CircularLoader = lazy(() => import("./components/AppLoader"));
const AdminLogin = lazy(() => import("./components/Admin/Login/AdminLogin"));
const ReportUserForm = lazy(
  () => import("@screens/SingleProductPage/Report/ReportForm"),
);
const SellerReportForm = lazy(
  () =>
    import("@screens/SellarDetailPage/Components/ReportForm/SellerReportForm"),
);
const BumpToTop = lazy(() => import("@screens/MyListing/Components/BumpToTop"));
const ThanksPageSection = lazy(
  () => import("./components/ThanksSection/ThanksPage"),
);
const VerificationRequests = lazy(
  () =>
    import("./components/Admin/PlanVerificationSection/VerificationRequests"),
);
const BlogsPage = lazy(() => import("@screens/Admin/BlogsPage"));
const BlogDetailPage = lazy(
  () => import("./components/Admin/Blog/Components/BlogDetailPage"),
);
const BlogsForm = lazy(
  () => import("./components/Admin/Blog/Components/BlogsForm"),
);
const Home = lazy(() => import("@screens/Home/Home"));
const AdminLayout = lazy(() => import("@components/Admin/Layout"));
const HomePage = lazy(() => import("@screens/Admin/HomePage"));
const NotFound = lazy(
  () => import("@screens/MyProfile/Components/NotFound/NotFound"),
);
const MyListing = lazy(() => import("@screens/MyListing/MyListing"));
const AllNotifications = lazy(
  () => import("./components/Header/AllNotifications"),
);
const SubAdminsList = lazy(
  () => import("./components/Admin/SubAdmins/SubAdminsList"),
);
const AddAdmin = lazy(() => import("./components/Admin/SubAdmins/AddAdmin"));

const UpdateAdmin = lazy(
  () => import("@components/Admin/SubAdmins/UpdateAdmin"),
);
const AdminRefundPolicy = lazy(
  () => import("@components/Admin/LegalPoliciesSection/RefundPolicy"),
);
const TermsAndCondition = lazy(
  () => import("@components/Admin/LegalPoliciesSection/TermsAndCondition"),
);
const AdminPrivacyPolicy = lazy(
  () => import("@components/Admin/LegalPoliciesSection/PrivacyPolicy"),
);
const AdminDisclaimer = lazy(
  () => import("@components/Admin/LegalPoliciesSection/Disclaimer"),
);
const AdminCommunityGuidelines = lazy(
  () => import("@components/Admin/LegalPoliciesSection/Guidelines"),
);
const AddAdminPrivacyPolicy = lazy(
  () =>
    import("@components/Admin/LegalPoliciesSection/AddSection/AddPrivacyPolicy"),
);
const UpdateAdminPrivacyPolicy = lazy(
  () =>
    import("@components/Admin/LegalPoliciesSection/AddSection/UpdatePrivacyPolicy"),
);
const SellerAllProducts = lazy(
  () => import("@components/SellerProducts/SellerProducts"),
);
const MyProfile = lazy(() => import("@screens/MyProfile/MyProfile"));
const ListingsPage = lazy(() => import("@screens/Admin/ListingsPage"));
const ReportsPage = lazy(() => import("@screens/Admin/ReportsPage"));
const SellersPage = lazy(() => import("@screens/Admin/SellersPage"));
const TicketsPage = lazy(() => import("@screens/Admin/TicketsPage"));
const SettingsPage = lazy(() => import("@screens/Admin/SettingsPage"));
const TransactionsPage = lazy(() => import("@screens/Admin/TransactionsPage"));
const NotificationPage = lazy(() => import("@screens/Admin/NotificationPage"));
const SingleProductPage = lazy(
  () => import("@screens/SingleProductPage/SingleProductPage"),
);
const SellerDetail = lazy(
  () => import("@screens/SellarDetailPage/SellerDetail"),
);
const ProductCategories = lazy(
  () => import("@screens/ProductCategory/ProductCategory"),
);
const AddPost = lazy(() => import("@screens/AddPost/AddPost"));
const ProductCategory = lazy(
  () => import("@screens/ProductCategory/ProductCategory"),
);
const SellerDetailPage = lazy(() => import("@screens/Admin/SellerDetailPage"));
const ListingDetailPage = lazy(
  () => import("@screens/Admin/ListingDetailPage"),
);
const TicketDetailPage = lazy(() => import("@screens/Admin/TicketDetailPage"));
const TransactionDetailPage = lazy(
  () => import("@screens/Admin/TransactionDetailPage"),
);
const MySavedProducts = lazy(
  () => import("@screens/SavedProducts/MySavedProducts"),
);
const Help = lazy(() => import("@screens/MiscPages/Help"));
const TermsOfUse = lazy(() => import("@screens/MiscPages/TermsOfUse"));
const PrivacyPolicy = lazy(() => import("@screens/MiscPages/PrivacyPolicy"));
const Blogs = lazy(() => import("@screens/Blogs/Blogs"));
const ReportDetailPage = lazy(() => import("@screens/Admin/ReportDetailPage"));
const SubscriptionPlanDetail = lazy(
  () => import("@screens/SubscriptionPlanDetail/SubscriptionPlanDetail"),
);
const PlansHistory = lazy(() => import("@screens/PlansHistory/PlansHistory"));
const Tickets = lazy(() => import("@screens/Tickets/Tickets"));
const SignUp = lazy(() => import("@screens/SIgnUp/SignUp"));
const VerifyEmail = lazy(() => import("@screens/VerifyEmail/VerifyEmail"));
const OtpVerification = lazy(
  () => import("@screens/OtpVerification/OtpVerification"),
);
const ChangePassword = lazy(
  () => import("@screens/ChangePassword/ChangePassword"),
);
const Signin = lazy(() => import("@screens/Signin/Signin"));
const TransactionHistory = lazy(
  () => import("@screens/TransectionHistory/TransactionHistory"),
);
const Disclaimer = lazy(() => import("@screens/MiscPages/Disclaimer"));
const CommunityGuidelines = lazy(
  () => import("@screens/MiscPages/CommunityGuidelines"),
);
const RefundPolicy = lazy(() => import("@screens/MiscPages/RefundPolicy"));
const SingleBlogPage = lazy(
  () => import("@screens/SingleBlogPage/SingleBlogPage"),
);
const Chat = lazy(() => import("@screens/Chat/Chat"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "singleproductpage/:id", element: <SingleProductPage /> },
      { path: "sellerDetail/:id", element: <SellerDetail /> },
      { path: "sellerReportForm", element: <SellerReportForm /> },
      { path: "productcategory", element: <ProductCategories /> },
      { path: "seller-analytics", element: <Analytics /> },
      { path: "addpost", element: <AddPost /> },
      { path: "edit-listing", element: <EditPost /> },
      { path: "my-profile/:id", element: <MyProfile /> },
      { path: "thanks", element: <ThanksPageSection /> },
      { path: "subscriptionplandetail", element: <SubscriptionPlanDetail /> },
      { path: "checkout-info-form", element: <CheckoutForm /> },
      { path: "bump-payment", element: <BumpPayment /> },
      { path: "report-user", element: <ReportUserForm /> },
      { path: "planshistory", element: <PlansHistory /> },
      { path: "my-listing", element: <MyListing /> },
      { path: "all-seller-products/:id", element: <SellerAllProducts /> },
      { path: "bumptotop", element: <BumpToTop /> },
      { path: "mysavedproducts", element: <MySavedProducts /> },
      { path: "/help", element: <Help /> },
      { path: "termsofuse", element: <TermsOfUse /> },
      { path: "privacypolicy", element: <PrivacyPolicy /> },
      { path: "blogs", element: <Blogs /> },
      { path: "Tickets", element: <Tickets /> },
      { path: "signup", element: <SignUp /> },
      { path: "signin", element: <Signin /> },
      { path: "verify-email", element: <VerifyEmail /> },
      { path: "otp-verification/:id", element: <OtpVerification /> },
      { path: "change-password/:id", element: <ChangePassword /> },
      { path: "transaction-history", element: <TransactionHistory /> },
      { path: "disclaimer", element: <Disclaimer /> },
      { path: "communityguidelines", element: <CommunityGuidelines /> },
      { path: "returnpolicy", element: <RefundPolicy /> },
      { path: "singleblogpage/:id", element: <SingleBlogPage /> },
      { path: "all-notifications", element: <AllNotifications /> },
      { path: "chat", element: <Chat /> },
      { path: "*", element: <NotFound /> },
    ],
  },

  { path: "/admin/login", element: <AdminLogin /> },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { path: "dashboard", element: <HomePage /> },
      { path: "manage-sellers", element: <SellersPage /> },
      { path: "blogs", element: <BlogsPage /> },
      { path: "blogs-form", element: <BlogsForm /> },
      { path: "blog-detail/:id", element: <BlogDetailPage /> },
      { path: "manage-sellers/:id", element: <SellerDetailPage /> },
      { path: "manage-listings", element: <ListingsPage /> },
      { path: "all-users-list", element: <AllUsers /> },
      { path: "manage-listings/:id", element: <ListingDetailPage /> },
      { path: "transactions", element: <TransactionsPage /> },
      { path: "verification-requests", element: <VerificationRequests /> },
      { path: "transaction/:id", element: <TransactionDetailPage /> },
      { path: "sub-admins-list", element: <SubAdminsList /> },
      { path: "add-sub-admin", element: <AddAdmin /> },
      { path: "coupons", element: <CouponsSection /> },
      { path: "add-coupon", element: <AddCoupon /> },
      { path: "edit-coupon/:id", element: <EditCoupon /> },
      { path: "update-sub-admin/:id", element: <UpdateAdmin /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "report-detail", element: <ReportDetailPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "tickets", element: <TicketsPage /> },
      { path: "ticket/:id", element: <TicketDetailPage /> },
      { path: "notifications", element: <NotificationPage /> },
      { path: "singleproductpage/:id", element: <SingleProductPage /> },
      { path: "productcategory", element: <ProductCategory /> },
      { path: "refund-policy", element: <AdminRefundPolicy /> },
      { path: "terms-condition", element: <TermsAndCondition /> },
      { path: "privacy-policy", element: <AdminPrivacyPolicy /> },
      { path: "add-privacy-policy", element: <AddAdminPrivacyPolicy /> },
      {
        path: "update-privacy-policy/:id",
        element: <UpdateAdminPrivacyPolicy />,
      },
      { path: "disclaimer", element: <AdminDisclaimer /> },
      { path: "community-guidelines", element: <AdminCommunityGuidelines /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <Suspense fallback={<CircularLoader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
