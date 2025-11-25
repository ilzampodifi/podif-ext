/// <reference path="./vscode-elements.d.ts" />
import React, { useState, useEffect } from "react";
import { VscodeButton, VscodeCheckbox } from "@vscode-elements/react-elements";
import "@vscode-elements/elements";

// Get VS Code API
declare function acquireVsCodeApi(): any;
const vscode = acquireVsCodeApi();

const SettingsApp: React.FC = () => {
  const [apiKey, setApiKey] = useState("");
  const [autoSave, setAutoSave] = useState(true);
  const [theme, setTheme] = useState("auto");
  const [maxResults, setMaxResults] = useState("10");

  // Listen for messages from the extension
  useEffect(() => {
    const messageHandler = (event: MessageEvent) => {
      const message = event.data;
      
      switch (message.type) {
        case "settingSaved":
          console.log("Setting saved:", message.key, message.value);
          break;
      }
    };

    window.addEventListener("message", messageHandler);
    return () => window.removeEventListener("message", messageHandler);
  }, []);

  const handleSaveSettings = () => {
    // Send all settings to extension
    vscode.postMessage({
      command: "saveSetting",
      key: "all",
      value: {
        apiKey,
        autoSave,
        theme,
        maxResults: parseInt(maxResults),
      },
    });

    vscode.postMessage({
      command: "info",
      text: "Settings saved successfully! ✅",
    });
  };

  const handleResetSettings = () => {
    setApiKey("");
    setAutoSave(true);
    setTheme("auto");
    setMaxResults("10");
    
    vscode.postMessage({
      command: "info",
      text: "Settings reset to defaults",
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>⚙️ Podifi Settings</h1>
      <p style={{ opacity: 0.8, marginBottom: "30px" }}>
        Configure your Podifi extension preferences
      </p>

      {/* General Settings */}
      <div
        style={{
          background: "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-panel-border)",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h2>🔧 General Settings</h2>
        
        <div style={{ marginBottom: "20px" }}>
          <label
            htmlFor="apiKey"
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "500",
            }}
          >
            API Key
          </label>
          <vscode-textfield
            id="apiKey"
            value={apiKey}
            onInput={(e: any) => setApiKey(e.target.value)}
            placeholder="Enter your API key"
            style={{ width: "100%" }}
          />
          <small style={{ opacity: 0.7, fontSize: "12px" }}>
            Your API key for accessing Podifi services
          </small>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <VscodeCheckbox
            checked={autoSave}
            onChange={(e: any) => setAutoSave(e.target.checked)}
          >
            Enable Auto-Save
          </VscodeCheckbox>
          <div style={{ marginLeft: "24px", marginTop: "4px" }}>
            <small style={{ opacity: 0.7, fontSize: "12px" }}>
              Automatically save your work as you type
            </small>
          </div>
        </div>
      </div>

      {/* Appearance Settings */}
      <div
        style={{
          background: "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-panel-border)",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h2>🎨 Appearance</h2>
        
        <div style={{ marginBottom: "20px" }}>
          <label
            htmlFor="theme"
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "500",
            }}
          >
            Theme
          </label>
          <vscode-dropdown
            id="theme"
            value={theme}
            onChange={(e: any) => setTheme(e.target.value)}
            style={{ width: "100%" }}
          >
            <vscode-option value="auto">Auto (Follow VS Code)</vscode-option>
            <vscode-option value="light">Light</vscode-option>
            <vscode-option value="dark">Dark</vscode-option>
          </vscode-dropdown>
        </div>
      </div>

      {/* Advanced Settings */}
      <div
        style={{
          background: "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-panel-border)",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "30px",
        }}
      >
        <h2>🚀 Advanced</h2>
        
        <div style={{ marginBottom: "20px" }}>
          <label
            htmlFor="maxResults"
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "500",
            }}
          >
            Max Results
          </label>
          <vscode-textfield
            id="maxResults"
            type="number"
            value={maxResults}
            onInput={(e: any) => setMaxResults(e.target.value)}
            min="1"
            max="100"
            style={{ width: "200px" }}
          />
          <div style={{ marginTop: "4px" }}>
            <small style={{ opacity: 0.7, fontSize: "12px" }}>
              Maximum number of results to display (1-100)
            </small>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <VscodeButton onClick={handleSaveSettings}>
          Save Settings
        </VscodeButton>
        <VscodeButton secondary onClick={handleResetSettings}>
          Reset to Defaults
        </VscodeButton>
      </div>

      {/* Current Values Display */}
      <div
        style={{
          marginTop: "30px",
          padding: "15px",
          background: "var(--vscode-textBlockQuote-background)",
          borderLeft: "3px solid var(--vscode-textLink-foreground)",
          borderRadius: "4px",
        }}
      >
        <strong>Current Settings:</strong>
        <pre
          style={{
            marginTop: "10px",
            padding: "10px",
            background: "var(--vscode-editor-background)",
            borderRadius: "4px",
            fontSize: "12px",
          }}
        >
          {JSON.stringify(
            {
              apiKey: apiKey ? "***" + apiKey.slice(-4) : "(not set)",
              autoSave,
              theme,
              maxResults: parseInt(maxResults),
            },
            null,
            2
          )}
        </pre>
      </div>
    </div>
  );
};

export default SettingsApp;

