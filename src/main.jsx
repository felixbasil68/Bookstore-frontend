import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import ContextShare from "./ContextAPI/ContextShare.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ContextShare>
        <GoogleOAuthProvider clientId="404701054333-g8muc2kae31vchp1fs9h2bl42hm6711j.apps.googleusercontent.com">
          <App />
        </GoogleOAuthProvider>;


      </ContextShare>

    </BrowserRouter>
  </StrictMode>
);
