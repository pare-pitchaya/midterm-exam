import React from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes/route";

export default function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}
