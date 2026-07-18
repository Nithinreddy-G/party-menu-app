import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

import AuthProvider from "./context/AuthContext";
import SavedRecipeProvider from "./context/SavedRecipeContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SavedRecipeProvider>
          <App />
        </SavedRecipeProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);