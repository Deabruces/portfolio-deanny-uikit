# deanny-uikit

A modern, reusable UI component library built with React and TypeScript, powered by Vite.

## Features

- Customizable React components
- TypeScript support with generated declaration files
- Easy integration into any React project
- Fast development with Vite

## Installation

Install the library via npm:

```sh
npm install deanny-uikit
```

## Usage

Import and use components in your React project:

```tsx
import { Button } from "deanny-uikit";

function App() {
  return <Button label="Click Me" />;
}
```

## Development

To develop and build the library locally:

```sh
# Install dependencies
npm install

# Run the development server
npm run dev

# Build the library (includes type generation)
npm run build
```

## TypeScript Types

Type definitions are automatically generated and included in the package. No extra setup is required.

## Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements or new features.

## License

MIT

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
