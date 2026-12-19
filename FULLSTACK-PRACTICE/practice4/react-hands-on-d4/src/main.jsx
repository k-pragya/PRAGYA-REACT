import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import {
  EmployeeProvider,
} from "./context/EmployeeContext";

import ErrorBoundary from "./errorBoundary/ErrorBoundary";

ReactDOM.createRoot(
  document.getElementById(
    "root"
  )
).render(
  <React.StrictMode>
    <ErrorBoundary>
      <EmployeeProvider>
        <App />
      </EmployeeProvider>
    </ErrorBoundary>
  </React.StrictMode>
);