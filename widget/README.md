# Naija Tax Agent (SDK)

The SDK wrapper for the Naija Tax Agent app features (Backend Agent + Frontend).

It is a minimal setup to get React working in Vite with HMR and some ESLint rules. [Preact + TypeScript + Vite]

## Prerequisites

- Preact
- Typescript
- Vite

## Installation

1. Clone the repository:

2. Install dependencies using npm:

```bash
npm install
```
## Development
### Running the Project
To start the development server with hot module reloading (HMR), run:

```bash
npm run dev -- --port 8500 --host
```
The application will be available at `http://localhost:8500` as we specify another port not to clash with the Naija Tax Agent frontend.

## Build the SDK

To build the SDK for production, run:

```bash
npm run build
```

This will run the `npm run build:sdk && npm run build:demo` i.e build both the demo and the SDK npm publishing 
  "scripts": {
    "dev": "vite",
    "preview": "vite preview",
    "build": "npm run build:sdk && npm run build:demo",
    "build:sdk": "tsup",
    "build:demo": "tsc -b && vite build"
  },


## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
