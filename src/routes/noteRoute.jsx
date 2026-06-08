import { Outlet } from "react-router";
import HomePage from "../pages/HomePage";
import CreateNotePage from "../pages/CreateNotePage";

export const noteRoute = {
  path: "notes",
  element: <Outlet />,
  children: [
    { index: true, element: <HomePage /> },
    { path: "new", element: <CreateNotePage /> },
    { path: ":noteId/edit", element: <div>Edit</div> },
  ],
};
