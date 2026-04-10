// eslint.config.js

import eslint from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'

export default [
    {
        files: ['src/**/*.js'],

        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module'
        },

        ...eslint.configs.recommended,

        rules: {
            'no-console': 'error',
            'no-useless-catch': 'off',
            quotes: ['error', 'single', { allowTemplateLiterals: true }]
        }
    },

    eslintConfigPrettier
]
