import { createBrowserRouter } from "react-router";
import Root from "../root/Root";
import ErrorPage from "../components/error/ErrorPage";
import Home from "../components/home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        Component: Home,
      },
    ],
  },
]);
