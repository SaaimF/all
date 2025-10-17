import { createBrowserRouter } from "react-router-dom";
import DashBoard from "../../Screens/Dashboard";
import AllProducts from "../../Screens/AllProducts";
import OrderList from "../../Screens/OrderList/OrderList";
import SignIn from "../../Screens/Auth";
import Buyers from "../../Screens/Buyers";
import Sallers from "../../Screens/Sallers";
import BuyerSallerInfo from "../../Screens/BuyerSallerInfo/BuyerSallerInfo";
import Kyc from "../../Screens/Kyc";
import ApprovedKyc from "../../Screens/Approved";
import DeclinedKyc from "../../Screens/DeclinedKyc";
import Profile from "../../Screens/Profile";
import Middleware from "./Middleware";
import CategoryPage from "../../Screens/CategoryPage";

export const router = createBrowserRouter([
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/",
    element: <Middleware />,
    children: [
      {
        index: true,
        element: <DashBoard />,
      },
      {
        path: "products",
        element: <AllProducts />,
      },
      {
        path: "ordersList",
        element: <OrderList />,
      },
      {
        path: "buyersList",
        element: <Buyers />,
      },
      {
        path: "sellersList",
        element: <Sallers />,
      },
      {
        path: "userInfo",
        element: <BuyerSallerInfo />
      },
      {
        path: "kyc/pendingAprovals",
        element: <Kyc />
      },
      {
        path: "kyc/approved",
        element: <ApprovedKyc />
      },
      {
        path: "kyc/declined",
        element: <DeclinedKyc />
      },
      {
        path: "profile",
        element: <Profile />
      },
      {
        path: "category",
        element: <CategoryPage />
      }
    ]
  }
]);
