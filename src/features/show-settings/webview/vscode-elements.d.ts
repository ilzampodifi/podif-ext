// Type declarations for vscode-elements web components
import "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "vscode-button": any;
      "vscode-checkbox": any;
      "vscode-textfield": any;
      "vscode-badge": any;
      "vscode-divider": any;
      "vscode-icon": any;
      "vscode-label": any;
      "vscode-link": any;
      "vscode-progressring": any;
      "vscode-radio": any;
      "vscode-radio-group": any;
      "vscode-tag": any;
      "vscode-textarea": any;
      "vscode-dropdown": any;
      "vscode-option": any;
    }
  }
}
