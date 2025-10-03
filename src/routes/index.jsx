import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/main-layout";
import Home from "../pages/home";
import Wishlist from "../pages/wishlist";
import Cart from "../pages/cart";
import Order from "../pages/order";
import Orders from "../pages/orders";
import Detail from "../pages/detail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,   // asosiy sahifa
      },
      {
        path: "wishlist",
        element: <Wishlist />,
      },
      {
        path: "detail/:id",
        element: <Detail />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "order",
        element: <Order />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
    ],
  },
  {
    path: "*",
    element: <h1 className="text-center text-2xl font-bold mt-10">404 | Page Not Found</h1>,
  },
]);

export { router };
