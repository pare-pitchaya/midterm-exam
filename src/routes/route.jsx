import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { noteRoute } from "./noteRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Outlet />,
    children: [{ index: true, element: <Navigate to="/notes" /> }, noteRoute],
  },
]);
