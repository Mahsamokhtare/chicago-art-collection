import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { Gallery } from "./pages/Gallery";
import { Applayout } from "./components/layouts/AppLayout";

export const router = createBrowserRouter([
  {
    element: <Applayout />,
    children: [
      { path: "/", element: <HomePage></HomePage> },
      { path: "/gallery", element: <Gallery /> },
    ],
  },
]);
