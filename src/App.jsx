import React from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes/route";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}
