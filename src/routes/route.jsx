import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import CreateNotePage from "../pages/CreateNotePage";

export const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/create", element: <CreateNotePage /> },
]);
