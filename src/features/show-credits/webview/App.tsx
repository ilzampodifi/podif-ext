/// <reference path="./vscode-elements.d.ts" />
import React from "react";
import { VscodeButton } from "@vscode-elements/react-elements";
import "@vscode-elements/elements";

// Get VS Code API
declare function acquireVsCodeApi(): any;
const vscode = acquireVsCodeApi();

const CreditsApp: React.FC = () => {
  const handleOpenGitHub = () => {
    vscode.postMessage({
      command: "openUrl",
      url: "https://github.com/podifi/podifi",
    });
  };

  const handleShowMessage = () => {
    vscode.postMessage({
      command: "info",
      text: "Thank you for using Podifi! 🎙️",
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🎙️ Podifi Credits</h1>
      <p style={{ opacity: 0.8, marginBottom: "30px" }}>
        Thank you for using Podifi - Your AI-powered podcast assistant
      </p>

      <div
        style={{
          background: "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-panel-border)",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h2>👥 Team</h2>
        <ul style={{ lineHeight: "1.8" }}>
          <li>
            <strong>Developer:</strong> Podifi Team
          </li>
          <li>
            <strong>Version:</strong> 0.0.1
          </li>
          <li>
            <strong>License:</strong> MIT
          </li>
        </ul>
      </div>

      <div
        style={{
          background: "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-panel-border)",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h2>🛠️ Built With</h2>
        <ul style={{ lineHeight: "1.8" }}>
          <li>React - UI Framework</li>
          <li>TypeScript - Type Safety</li>
          <li>VS Code Extension API</li>
          <li>vscode-elements - UI Components</li>
        </ul>
      </div>

      <div
        style={{
          background: "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-panel-border)",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "30px",
        }}
      >
        <h2>📝 Acknowledgments</h2>
        <p>
          Special thanks to the open-source community and all contributors who
          made this project possible.
        </p>
      </div>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <VscodeButton onClick={handleOpenGitHub}>Open on GitHub</VscodeButton>
        <VscodeButton secondary onClick={handleShowMessage}>
          Show Thank You Message
        </VscodeButton>
      </div>
    </div>
  );
};

export default CreditsApp;
