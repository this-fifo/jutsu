# Jutsu Example Application

Sample app to test Jutsu - a React component for integrating Jitsi Meet video conferencing.

## Prerequisites

Before running the example, you need to build the parent react-jutsu package:

```bash
# From the parent directory
cd ..
npm install  # or yarn install
npm run build
```

## Running the Example

```bash
# Install dependencies
npm install  # or yarn install

# Start the development server
npm start  # or yarn start
```

The app will open at http://localhost:3000

## Important Notes

### Jitsi External API Script

This example loads `external_api.js` from meet.jit.si for demonstration purposes only.

**For production applications:**
- DO NOT use meet.jit.si's external_api.js in production
- Self-host the external_api.js file from your own Jitsi Meet instance
- See: https://jitsi.github.io/handbook/docs/dev-guide/dev-guide-iframe/

### Chrome Compatibility

Chrome may have issues with 3+ participants in P2P mode. Check `App.js` for commented configuration examples that can help improve Chrome compatibility.

See: https://github.com/this-fifo/jutsu/issues/135

## Features Demonstrated

- Basic room creation and joining
- Display name configuration
- Optional password protection
- Meeting end event handling
- Custom loading component
