// 拡張機能の TypeScript に ESLint 9 で従来のリントルールを適用する。
const typescriptPlugin = require('@typescript-eslint/eslint-plugin');
const typescriptParser = require('@typescript-eslint/parser');

module.exports = [
    { ignores: ['out/**', 'dist/**', '**/*.d.ts'] },
    {
        files: ['src/**/*.ts'],
        linterOptions: { reportUnusedDisableDirectives: 'off' },
        languageOptions: {
            parser: typescriptParser,
            ecmaVersion: 6,
            sourceType: 'module'
        },
        plugins: {
            '@typescript-eslint': typescriptPlugin
        },
        rules: {
            '@typescript-eslint/no-unused-vars': ['error', {
                vars: 'all',
                args: 'after-used',
                caughtErrors: 'none',
                ignoreRestSiblings: false,
                argsIgnorePattern: '^_'
            }],
            curly: 'warn',
            eqeqeq: 'warn',
            'no-throw-literal': 'warn',
            semi: 'warn'
        }
    }
];
