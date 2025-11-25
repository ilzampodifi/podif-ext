import React from "react";
import { createRoot } from "react-dom/client";
import CreditsApp from "./App";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <CreditsApp />
    </React.StrictMode>
  );
}
