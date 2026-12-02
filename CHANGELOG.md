# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.0.0] - 2025-10-27

### Breaking Changes

- **Requires React 18+**: Dropped support for React 15, 16, and 17. Minimum version is now React 18.0.0
- **Requires Node 18+**: Minimum Node.js version is now 18.0.0 (current LTS)
- **Module Format**: Now ships as dual package (ESM + CJS) which may affect some older build tools
- **Removed Dependencies**: Removed all Babel and Rollup dependencies

### Added

- **Full TypeScript Support**: Complete rewrite of source code in TypeScript
  - All source files migrated from JavaScript to TypeScript
  - Comprehensive type definitions for all Jitsi Meet API options
  - Strong typing for hook parameters and return values
  - Component props fully typed with proper interfaces
  - Generated type declarations included in package (`dist/index.d.ts`)
- **Comprehensive Test Suite**: Added 29 tests with Bun test runner
  - 14 tests for `useJitsi` hook covering all functionality
  - 15 tests for `Jutsu` component covering all props and states
  - Mock implementations for Jitsi External API
  - Full coverage of error handling and edge cases
- **Modern Build System**: Migrated to tsup (esbuild-based)
  - Fast builds with sourcemaps
  - Generates both CommonJS and ESM outputs
  - Automatic type declaration generation
  - Clean, optimized output
- **Bun Integration**: Development tooling powered by Bun
  - Fast package installation
  - Built-in test runner
  - Quick script execution
- **Enhanced Documentation**:
  - Production deployment warnings (meet.jit.si is test-only)
  - Troubleshooting section for Chrome multi-participant issues ([#135](https://github.com/this-fifo/jutsu/issues/135))
  - Configuration examples for production stability
  - Migration guide from v3.x to v4.x
  - Self-hosting guidance for Jitsi Meet API
- **Comprehensive Type Definitions** (`src/types.ts`):
  - Full Jitsi Meet API configuration options
  - P2P configuration with Chrome compatibility settings
  - All Jitsi events and commands typed
  - Device management types
  - Participant and room info types
- **Example App Improvements**:
  - Upgraded to React 18
  - Added production deployment warnings
  - Documented Chrome compatibility configurations
  - Enhanced README with setup instructions

### Changed

- **Build Output**: Now generates `dist/index.js` (CJS), `dist/index.mjs` (ESM), and `dist/index.d.ts` (types)
- **Entry Points**: Updated package.json with modern `exports` field
- **Source Structure**:
  - `src/index.js` → `src/index.ts` (barrel export)
  - `src/useJitsi.js` → `src/useJitsi.ts`
  - `src/index.js` (component) → `src/Jutsu.tsx`
  - Added `src/types.ts` for shared type definitions
  - Added `src/__tests__/` for test files
- **Package Scripts**:
  - `build`: Now uses `tsup` instead of `rollup`
  - `dev`: New watch mode with `tsup --watch`
  - `test`: Now uses `bun test`
- **Dependencies**: Modernized all development dependencies
  - Removed: Rollup, Babel, old ESLint config
  - Added: TypeScript, tsup, Bun test tools, @testing-library/react
  - Updated: ESLint to v9, React to v19 (devDependencies)
- **Peer Dependencies**:
  - React: `^15.0.0 || ^16.0.0 || ^17.0.0` → `^18.0.0 || ^19.0.0`
  - React-DOM: `^15.0.0 || ^16.0.0 || ^17.0.0` → `^18.0.0 || ^19.0.0`
- **Configuration Files**:
  - Removed: `.babelrc`, `rollup.config.js`
  - Added: `tsconfig.json`, `tsup.config.ts`, `bunfig.toml`, `test-setup.ts`

### Fixed

- Fixed cleanup function in `useJitsi` hook that was referencing stale state
- Improved error handling when Jitsi API is not available
- Improved error handling when DOM elements are not found

### Removed

- Removed `index.d.ts` (type definitions now generated from TypeScript source)
- Removed all Babel configuration and dependencies
- Removed all Rollup configuration and dependencies
- Removed `src/test.js` (replaced with proper test suite)

### Technical Details

**TypeScript Configuration:**
- Target: ES2020
- Module: ESNext
- Strict mode enabled
- JSX: react-jsx (modern transform)

**Build Configuration:**
- Bundler: tsup (esbuild-based)
- Formats: CommonJS + ESM
- Source maps: Yes
- Minification: No (for better debugging)

**Testing:**
- Framework: Bun built-in test runner
- DOM: happy-dom for DOM mocking
- Testing Library: @testing-library/react
- Coverage: 29 tests, 77 assertions

### Migration Notes

**From v3.x to v4.x:**

1. **Update Dependencies**:
   ```bash
   npm install react@18 react-dom@18
   npm install react-jutsu@latest
   ```

2. **No Code Changes Required**: The public API is unchanged. All your existing code will work as-is.

3. **TypeScript Users**: You now get full type checking and autocomplete for free. Remove any custom type definitions you may have created.

4. **Production Users**: Review the README for important notes about self-hosting `external_api.js` instead of using `meet.jit.si` in production.

5. **Chrome Users**: If you experience issues with 3+ participants, see the troubleshooting section in the README.

---

## [3.0.3] - Previous releases

See git history for changes in versions 3.0.3 and earlier.
