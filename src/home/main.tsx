import "../styles/report-base.css";
import React from "react";
import { createRoot } from "react-dom/client";
import { Home } from "./Home.js";
import "../tasty/styles.css";
import "./home.css";
import '../styles/apple-theme.css';
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Home />
  </React.StrictMode>,
);
