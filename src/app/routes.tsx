import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Splash } from "./components/screens/Splash";
import { Login } from "./components/screens/Login";
import { OTP } from "./components/screens/OTP";
import { ProfileSetup } from "./components/screens/ProfileSetup";
import { Home } from "./components/screens/Home";
import { Categories } from "./components/screens/Categories";
import { ProviderList } from "./components/screens/ProviderList";
import { ProviderProfile } from "./components/screens/ProviderProfile";
import { Favourites } from "./components/screens/Favourites";
import { Profile } from "./components/screens/Profile";
import { OfferDetail } from "./components/screens/OfferDetail";
import { AffiliateRegistration } from "./components/screens/AffiliateRegistration";
import { FranchiseRegistration } from "./components/screens/FranchiseRegistration";
import { BusinessPromotion } from "./components/screens/BusinessPromotion";
import { SelfRegistration } from "./components/screens/SelfRegistration";
import { Payment } from "./components/screens/Payment";
import { Call } from "./components/screens/Call";
import { CategoryDetail } from "./components/screens/CategoryDetail";
import { SuperAdminDashboard } from "./components/screens/SuperAdminDashboard";
import { FranchiseDashboard } from "./components/screens/FranchiseDashboard";
import { AffiliateDashboard } from "./components/screens/AffiliateDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Splash />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/otp",
    element: <OTP />,
  },
  {
    path: "/profile-setup",
    element: <ProfileSetup />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/categories",
        element: <Categories />,
      },
      {
        path: "/category/:categoryId",
        element: <CategoryDetail />,
      },
      {
        path: "/categories/:categoryId/:subcategoryId",
        element: <ProviderList />,
      },
      {
        path: "/provider/:providerId",
        element: <ProviderProfile />,
      },
      {
        path: "/offer/:offerId",
        element: <OfferDetail />,
      },
      {
        path: "/favourites",
        element: <Favourites />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/affiliate-registration",
        element: <AffiliateRegistration />,
      },
      {
        path: "/franchise-registration",
        element: <FranchiseRegistration />,
      },
      {
        path: "/business-promotion",
        element: <BusinessPromotion />,
      },
      {
        path: "/self-registration",
        element: <SelfRegistration />,
      },
      {
        path: "/payment",
        element: <Payment />,
      },
      {
        path: "/call",
        element: <Call />,
      },
      {
        path: "/super-admin-dashboard",
        element: <SuperAdminDashboard />,
      },
      {
        path: "/franchise-dashboard",
        element: <FranchiseDashboard />,
      },
      {
        path: "/affiliate-dashboard",
        element: <AffiliateDashboard />,
      },
    ],
  },
]);
