import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createHashRouter, RouterProvider } from "react-router-dom";
import "./styles/site.css";
import "./styles/motion.css";
import { startMotion } from "./motion";
import routes from "./App";

startMotion();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={createHashRouter(routes)} />
  </StrictMode>
);
