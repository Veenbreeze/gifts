import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/index.css";
import App from "./App.jsx";
import { I18nProvider } from "./i18n/I18nContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { restoreGitHubPagesRoute } from "./utils/githubPagesRouting.js";

// GitHub Pages redirects unknown project-site paths through index.html with
// the original route in ?p=. Restore it before BrowserRouter reads location.
restoreGitHubPagesRoute(window.location, window.history, import.meta.env.BASE_URL);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <I18nProvider>
      <ThemeProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </I18nProvider>
  </StrictMode>
);
