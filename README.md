# React + TypeScript + Vite

## Contact form

The contact form sends messages through EmailJS directly from the browser.

1. Create an EmailJS account (preferably owned by the recipient) and connect an
   email service.
2. Create an email template that sends to the recipient's fixed email address.
   Include `{{name}}`, `{{email}}`, and `{{message}}` in the template, and set
   the reply-to address to `{{email}}`.
3. Copy `.env.example` to `.env.local` and fill in the EmailJS service ID,
   template ID, and public key from the EmailJS dashboard. Restart the Vite
   server after changing these values. For deployment, configure the same
   variables in the hosting provider's build environment and rebuild.
4. Send a test message and verify it arrives and that replies go to the
   submitter.

Vite exposes these values in the browser; use only the EmailJS public key,
never a private key or email password. Configure EmailJS's available origin
restrictions, rate limiting, and spam protection before deploying. Avoid
submitting sensitive personal information through this form.

## Backend

The backend has its own npm package with Express installed. To install its
dependencies, run `npm install` in the `backend` directory. No server has been
configured yet.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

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
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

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
