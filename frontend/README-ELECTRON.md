# DockHub Electron App

This Angular application is configured to run as a desktop application using Electron.

## Available Commands

### Development
```bash
# Run Angular dev server (browser mode)
npm start

# Build Angular app and run in Electron
npm run electron:dev
```

### Production Build
```bash
# Build Windows .exe installer
npm run electron:build:win

# Build for all platforms
npm run electron:build
```

### Testing Electron
```bash
# Build Angular app for Electron
npm run build:electron

# Run Electron app
npm run electron
```

## Output

The Windows installer (.exe) will be created in the `release` folder after running `npm run electron:build:win`.

## Configuration

- `electron.js` - Main Electron process
- `preload.js` - Preload script for secure context bridging
- `package.json` - Contains Electron Builder configuration
- `angular.json` - Updated to use static output mode for Electron

## Notes

- The app uses `outputMode: "static"` instead of SSR for Electron compatibility
- Base href is set to `./` for proper file:// protocol loading
- The installer allows custom installation directory and creates desktop shortcuts
