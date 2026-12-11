import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { inject } from "@vercel/analytics";
import App from "./App.tsx";
import "./index.css";
import TermsAndConditions from "./pages/terms-and-conditions.tsx";
import { WebAppModalProvider } from "./context/WebAppModalContext.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/terms-and-conditions/",
    element: <TermsAndConditions />,
  },
]);

inject();

createRoot(document.getElementById("root")!).render(
  <WebAppModalProvider>
    <RouterProvider router={router} />
  </WebAppModalProvider>
);
