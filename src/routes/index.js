import { Suspense, lazy } from "react";
import { Navigate, useRoutes, useLocation } from "react-router-dom";
// layouts
import MainLayout from "../layouts/main";
import DashboardLayout from "../layouts/dashboard";
import LogoOnlyLayout from "../layouts/LogoOnlyLayout";
// guards
import GuestGuard from "../guards/GuestGuard";
import AuthGuard from "../guards/AuthGuard";
// import RoleBasedGuard from '../guards/RoleBasedGuard';
// config
import { PATH_AFTER_LOGIN } from "../config";
// components
import LoadingScreen from "../components/LoadingScreen";

// ----------------------------------------------------------------------

const Loadable = (Component) => (props) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { pathname } = useLocation();

  return (
    <Suspense fallback={<LoadingScreen isDashboard={pathname.includes("/dashboard")} />}>
      <Component {...props} />
    </Suspense>
  );
};

export default function Router() {
  return useRoutes([
    {
      path: "auth",
      children: [
        {
          path: "login",
          element: (
            <GuestGuard>
              <Login />
            </GuestGuard>
          ),
        },
        {
          path: "register",
          element: (
            <GuestGuard>
              <Register />
            </GuestGuard>
          ),
        },
        { path: "login-unprotected", element: <Login /> },
        { path: "register-unprotected", element: <Register /> },
        { path: "reset-password", element: <ResetPassword /> },
        { path: "new-password", element: <NewPassword /> },
        { path: "verify", element: <VerifyCode /> },
      ],
    },

    // Dashboard Routes
    {
      path: "dashboard",
      element: (
        // <AuthGuard>
        <DashboardLayout />
        // </AuthGuard>
      ),
      children: [
        { element: <Navigate to={PATH_AFTER_LOGIN} replace />, index: true },
        { path: "coil/inventory", element: <GeneralAnalytics /> },
      ],
    },

    // Main Routes
    {
      path: "*",
      element: <LogoOnlyLayout />,
      children: [
        { path: "coming-soon", element: <ComingSoon /> },
        { path: "maintenance", element: <Maintenance /> },
        { path: "pricing", element: <Pricing /> },
        { path: "payment", element: <Payment /> },
        { path: "500", element: <Page500 /> },
        { path: "404", element: <Page404 /> },
        { path: "403", element: <Page403 /> },
        { path: "*", element: <Navigate to="/404" replace /> },
      ],
    },
    {
      path: "/",
      element: (
        // <AuthGuard>
        <DashboardLayout />
        // </AuthGuard>
      ),
      children: [
        { element: <Navigate to={PATH_AFTER_LOGIN} replace />, index: true },
        { path: "coil/inventory", element: <GeneralAnalytics /> },
      ],
    },
    {
      path: "coil",
      element: (
        // <AuthGuard>
        <DashboardLayout />
        // </AuthGuard>
      ),
      children: [
        { path: "list", element: <CoilList /> },
        { path: "settings", element: <CoilSettings /> },
        { path: ":id", element: <CoilDetails /> },
      ],
    },

    {
      path: "sale",
      element: (
        <AuthGuard>
          <DashboardLayout />
        </AuthGuard>
      ),
      children: [
        { path: "order/list", element: <SaleOrder /> },
        { path: "order/new", element: <NewSaleOrder /> },
        { path: "order/:id", element: <OrderDetails /> },
        { path: "order/edit/:id", element: <EditSaleOrder /> },
      ],
    },

    {
      path: "admin",
      element: (
        <AuthGuard>
          <DashboardLayout />
        </AuthGuard>
      ),
      children: [
        { path: "coil/settings", element: <CoilSettings /> },
        { path: "appUser/list", element: <CoilSettings /> },
        { path: "org/settings", element: <OrgSettings /> },
        { path: "org/departments", element: <Department /> },
        { path: "org/designations", element: <Designation /> },
        { path: "org/employee", element: <Employee /> },
        { path: "org/customer", element: <Customer /> },
        { path: "org/customer/new", element: <CustomerCreate /> },
        { path: "org/employee/create", element: <EmployeeCreate /> },
        { path: "org/warehouses", element: <Warehouse /> },
      ],
    },
    // {
    //   path: '/',
    //   element: <MainLayout />,
    //   children: [
    //     { element: <HomePage />, index: true },
    //     { path: 'about-us', element: <About /> },
    //     { path: 'contact-us', element: <Contact /> },
    //     { path: 'faqs', element: <Faqs /> },
    //   ],
    // },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
}

// AUTHENTICATION
const Login = Loadable(lazy(() => import("../pages/auth/Login")));
const Register = Loadable(lazy(() => import("../pages/auth/Register")));
const ResetPassword = Loadable(lazy(() => import("../pages/auth/ResetPassword")));
const NewPassword = Loadable(lazy(() => import("../pages/auth/NewPassword")));
const VerifyCode = Loadable(lazy(() => import("../pages/auth/VerifyCode")));

// DASHBOARD

// GENERAL
const GeneralApp = Loadable(lazy(() => import("../pages/dashboard/GeneralApp")));
const GeneralEcommerce = Loadable(lazy(() => import("../pages/dashboard/GeneralEcommerce")));
const GeneralAnalytics = Loadable(lazy(() => import("../pages/dashboard/CoilInventory")));
const GeneralBanking = Loadable(lazy(() => import("../pages/dashboard/GeneralBanking")));
const GeneralBooking = Loadable(lazy(() => import("../pages/dashboard/GeneralBooking")));

// ECOMMERCE
const EcommerceShop = Loadable(lazy(() => import("../pages/dashboard/EcommerceShop")));
const EcommerceProductDetails = Loadable(lazy(() => import("../pages/dashboard/EcommerceProductDetails")));
const EcommerceProductList = Loadable(lazy(() => import("../pages/dashboard/EcommerceProductList")));
const EcommerceProductCreate = Loadable(lazy(() => import("../pages/dashboard/EcommerceProductCreate")));
const EcommerceProductEdit = Loadable(lazy(() => import("../pages/dashboard/EcommerceProductEdit")));
const EcommerceCheckout = Loadable(lazy(() => import("../pages/dashboard/EcommerceCheckout")));

// COIL

const CoilList = Loadable(lazy(() => import("../pages/coil/CoilList")));
const CoilSettings = Loadable(lazy(() => import("../pages/coil/CoilSettings")));
const CoilDetails = Loadable(lazy(() => import("../pages/coil/CoilDetails")));
const CoilNo = Loadable(lazy(() => import("../pages/coil/CoilNo")));

// Sale
const SaleOrder = Loadable(lazy(() => import("../pages/sale/SaleOrder")));
const NewSaleOrder = Loadable(lazy(() => import("../pages/sale/NewSaleOrder")));
const EditSaleOrder = Loadable(lazy(() => import("../pages/sale/EditSaleOrder")));

// order
const OrderDetails = Loadable(lazy(() => import("../pages/order/OrderDetails")));

// Admin
const OrgSettings = Loadable(lazy(() => import("../pages/Organisation/OrgSettings")));
const Department = Loadable(lazy(() => import("../pages/Organisation/Department")));
const Designation = Loadable(lazy(() => import("../pages/Organisation/Designation")));
const Employee = Loadable(lazy(() => import("../pages/Organisation/Employee")));
const Customer = Loadable(lazy(() => import("../pages/Organisation/Customer/Customer")));
const CustomerCreate = Loadable(lazy(() => import("../pages/Organisation/Customer/CustomerCreate")));
const Company = Loadable(lazy(() => import("../pages/Organisation/Company")));
const EmployeeCreate = Loadable(lazy(() => import("../pages/Employee/EmployeeCreate")));
const Warehouse = Loadable(lazy(() => import("../pages/Organisation/Warehouse")));

// INVOICE
const InvoiceList = Loadable(lazy(() => import("../pages/dashboard/InvoiceList")));
const InvoiceDetails = Loadable(lazy(() => import("../pages/dashboard/InvoiceDetails")));
const InvoiceCreate = Loadable(lazy(() => import("../pages/sale/SaleOrder")));
const InvoiceEdit = Loadable(lazy(() => import("../pages/dashboard/InvoiceEdit")));

// BLOG
const BlogPosts = Loadable(lazy(() => import("../pages/dashboard/BlogPosts")));
const BlogPost = Loadable(lazy(() => import("../pages/dashboard/BlogPost")));
const BlogNewPost = Loadable(lazy(() => import("../pages/dashboard/BlogNewPost")));

// USER
const UserProfile = Loadable(lazy(() => import("../pages/dashboard/UserProfile")));
const UserCards = Loadable(lazy(() => import("../pages/dashboard/UserCards")));
const UserList = Loadable(lazy(() => import("../pages/dashboard/UserList")));
const UserAccount = Loadable(lazy(() => import("../pages/dashboard/UserAccount")));
const UserCreate = Loadable(lazy(() => import("../pages/dashboard/UserCreate")));

// APP
const Chat = Loadable(lazy(() => import("../pages/dashboard/Chat")));
const Mail = Loadable(lazy(() => import("../pages/dashboard/Mail")));
const Calendar = Loadable(lazy(() => import("../pages/dashboard/Calendar")));
const Kanban = Loadable(lazy(() => import("../pages/dashboard/Kanban")));

// TEST RENDER PAGE BY ROLE
const PermissionDenied = Loadable(lazy(() => import("../pages/dashboard/PermissionDenied")));

// MAIN
const HomePage = Loadable(lazy(() => import("../pages/Home")));
const About = Loadable(lazy(() => import("../pages/About")));
const Contact = Loadable(lazy(() => import("../pages/Contact")));
const Faqs = Loadable(lazy(() => import("../pages/Faqs")));
const ComingSoon = Loadable(lazy(() => import("../pages/ComingSoon")));
const Maintenance = Loadable(lazy(() => import("../pages/Maintenance")));
const Pricing = Loadable(lazy(() => import("../pages/Pricing")));
const Payment = Loadable(lazy(() => import("../pages/Payment")));
const Page500 = Loadable(lazy(() => import("../pages/Page500")));
const Page403 = Loadable(lazy(() => import("../pages/Page403")));
const Page404 = Loadable(lazy(() => import("../pages/Page404")));
