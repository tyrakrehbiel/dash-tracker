# React + TypeScript + Vite Starter Application

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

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
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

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
]);
```

## How I Made This

### Vite and Vitest

```shell
# Create app -- chose react and typescript; will include eslint
pnpm create vite

# Add vitest and coverage
pnpm i -D vitest @testing-library/react @testing-library/jest-dom happy-dom @vitest/coverage-istanbul
```

Add script to `package.json`:

```json
"test": "vitest",
"coverage": "vitest run --coverage"
```

Create setup file:

```ts
// setup.happy-dom.ts
import '@testing-library/jest-dom';
```

Update `vite.config.ts`:

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'happy-dom',
        setupFiles: './src/setup.happy-dom.ts',
        globals: true,
        coverage: {
            provider: 'istanbul',
            reporter: ['text', 'lcov'],
        },
    },
});
```

Create dummy test and run test and coverage scripts. Add 'coverage' to `.gitignore`.

### Prettier

```shell
# Add prettier for code formatting
pnpm i -D prettier
```

Add prettier script to `package.json`:

```json
"format": "prettier --write .",
```

Create prettier config file (`.prettierrc`):

```json
{
    "trailingComma": "es5",
    "tabWidth": 4,
    "semi": true,
    "singleQuote": true
}
```

### Husky

Install husky and lint-staged

```shell
pnpm add --save-dev husky lint-staged
pnpm exec husky init
node --eval "fs.writeFileSync('.husky/pre-commit','pnpm exec lint-staged\n')"
```

Add lint-staged config to `package.json`:

```json
"lint-staged": {
    "**/*": [
        "pnpm lint --fix",
    "pnpm format"
    ]
}
```

### Tailwind CSS

```shell
pnpm i tailwindcss @tailwindcss/vite
```

Add vite plugin:

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite';
...
plugins: [
    tailwindcss(),
],
```

Add tailwind import to root stylesheet:

```css
@import 'tailwindcss';
```

### Repo Structure

Structure based on [this post](https://thiraphat-ps-dev.medium.com/best-practices-for-structuring-a-react-typescript-project-f5ee7f9a264e)
