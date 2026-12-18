import { createBrowserRouter } from "react-router-dom";
import HomePage from "./src/pages/HomePage";
import LoginPage from "./src/pages/login/login";
import Dashboard from "./src/layouts/Dashboard";
import NonAuth from "./src/layouts/NonAuth";
import Root from "./src/layouts/Root";
import User from "./src/pages/user/User";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "",
        element: <Dashboard />,
        children: [
          {
            path: "",
            element: <HomePage />,
          },
          {
            path: "/users",
            element: <User />,
          },
        ],
      },
      {
        path: "/auth",
        element: <NonAuth />,
        children: [
          {
            path: "login",
            element: <LoginPage />,
          },
        ],
      },
    ],
  },
]);
