# smart-import-refactor README

This is the README for your extension "smart-import-refactor". After writing up a brief description, we recommend including the following sections.

## Features

Describe specific features of your extension including screenshots of your extension in action. Image paths are relative to this README file.

For example if there is an image subfolder under your extension project workspace:

\!\[feature X\]\(images/feature-x.png\)

> Tip: Many popular extensions utilize animations. This is an excellent way to show off your extension! We recommend short, focused animations that are easy to follow.

## Requirements

If you have any requirements or dependencies, add a section describing those and how to install and configure them.

## Extension Settings

Include if your extension adds any VS Code settings through the `contributes.configuration` extension point.

For example:

This extension contributes the following settings:

* `myExtension.enable`: Enable/disable this extension.
* `myExtension.thing`: Set to `blah` to do something.

## Known Issues

Calling out known issues can help limit users opening duplicate issues against your 🚀 Smart Import Refactor
Automatically updates imports when renaming/moving files in Visual Studio Code with Git history preservation.
✨ Features

🔄 Automatic Import Updates: Detects when you rename/move files and updates all imports automatically
🔍 Broken Import Scanner: Scan your entire workspace for broken imports
👁️ Preview Changes: See what will change before applying updates
📦 Multi-language Support: Works with TypeScript, JavaScript, React, Vue, Svelte
🌳 Git History Preservation: Optionally uses git mv to preserve file history
⚡ Smart Path Resolution: Intelligently finds the correct import paths
🎯 Batch Operations: Fix multiple broken imports at once

📦 Installation
From VSIX (Local Development)

Download the .vsix file
Open VSCode
Go to Extensions (Ctrl+Shift+X)
Click on the ... menu → "Install from VSIX"
Select the downloaded file

From Marketplace (Coming Soon)
Search for "Smart Import Refactor" in the VSCode Extensions marketplace.
🎯 Usage
Automatic Mode (Recommended)
The extension works automatically! Just rename or move a file and it will:

Detect the file change
Find all imports pointing to that file
Show you a preview (if enabled)
Update all imports automatically

Manual Commands

Scan for Broken Imports: Ctrl+Shift+P → "Smart Import: Scan for Broken Imports"
Fix All Broken Imports: Ctrl+Shift+P → "Smart Import: Fix All Broken Imports"

⚙️ Configuration
Go to Settings → Extensions → Smart Import Refactor
json{
  // Enable/disable automatic import updates
  "smartImportRefactor.autoUpdate": true,
  
  // Show preview before applying changes
  "smartImportRefactor.showPreview": true,
  
  // Use git mv to preserve file history
  "smartImportRefactor.preserveGitHistory": true,
  
  // File extensions to scan for imports
  "smartImportRefactor.supportedExtensions": [
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".vue",
    ".svelte"
  ]
}
🎬 Demo
Before Renaming
typescript// src/utils/helpers.ts
export const formatDate = (date: Date) => { ... }

// src/components/UserCard.tsx
import { formatDate } from '../utils/helpers';
After Renaming helpers.ts to dateHelpers.ts
typescript// src/utils/dateHelpers.ts
export const formatDate = (date: Date) => { ... }

// src/components/UserCard.tsx
import { formatDate } from '../utils/dateHelpers'; // ✅ Auto-updated!
🔧 Supported Import Styles
The extension recognizes and updates:
javascript// ES6 Imports
import { something } from './file';
import something from './file';
import * as something from './file';

// CommonJS
const something = require('./file');

// Dynamic Imports
const module = await import('./file');

// Re-exports
export { something } from './file';
export * from './file';
🐛 Troubleshooting
Imports not updating automatically?

Check that smartImportRefactor.autoUpdate is enabled
Verify the file extension is in supportedExtensions
Try running "Smart Import: Scan for Broken Imports" manually

Preview not showing?

Set smartImportRefactor.showPreview to true in settings

Git history not preserved?

Ensure you're in a Git repository
Check that smartImportRefactor.preserveGitHistory is enabled
The file must be tracked by Git

🛠️ Development
Setup
bash# Clone the repository
git clone https://github.com/yourusername/smart-import-refactor.git
cd smart-import-refactor

# Install dependencies
npm install

# Compile
npm run compile

# Watch for changes
npm run watch
Testing
Press F5 in VSCode to launch the extension in debug mode.
Building
bash# Create VSIX package
npm install -g @vscode/vsce
vsce package
📝 Known Issues

Imports using path aliases (e.g., @/components) are not yet supported
Very large projects (1000+ files) may experience slower scanning
Multiple files with the same name might show incorrect suggestions

🗺️ Roadmap

 Support for path aliases from tsconfig.json
 Support for Python imports
 Support for CSS/SCSS imports
 Undo last import update
 Statistics dashboard
 Team-wide settings sync

🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

Fork the repository
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request

📄 License
MIT License - see LICENSE file for details
💬 Feedback
Found a bug? Have a feature request? Please open an issue on GitHub!
⭐ Show Your Support
If this extension helped you, please consider:

⭐ Starring the repository
📝 Writing a review on the VSCode Marketplace
🐦 Sharing it with your team


Made with ❤️ for the VSCode community
