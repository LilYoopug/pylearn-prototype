import { createRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
// Hosted single-file builds can't use URL paths, so they set VITE_MEMORY=1 (see README).
const Router = import.meta.env.VITE_MEMORY ? MemoryRouter : BrowserRouter;
createRoot(document.getElementById("root")!).render(<Router><App /></Router>);
