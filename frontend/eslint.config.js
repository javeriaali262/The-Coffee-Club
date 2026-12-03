// ESLint ke core, browser globals aur React rules import karta hai.
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Project files ke lint rules aur ignore patterns yahan configure hote hain.
export default defineConfig([
  // Build output ko lint se bahar rakhta hai.
  globalIgnores(['dist']),
  {
    // JavaScript aur JSX files par yeh rules apply hote hain.
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    // Browser globals aur JSX parse karne ki settings.
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
