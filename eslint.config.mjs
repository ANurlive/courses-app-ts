import globals from 'globals';
import eslintJs from '@eslint/js';
// import { configs as tseslint } from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import pluginPrettier from 'eslint-plugin-prettier';
import parser from '@typescript-eslint/parser';
import tseslint from '@typescript-eslint/eslint-plugin';

// console.log(tseslint);

/** @type {import('eslint').Linter.FlatConfig[]} */
export default [
	{
		files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
		languageOptions: {
			globals: { ...globals.browser, ...globals.es2021 },
			parser,
			parserOptions: {
				project: './tsconfig.json',
			},
		},

		plugins: {
			'@typescript-eslint': tseslint,
			prettier: pluginPrettier,
			react: pluginReact,
		},
		settings: {
			react: {
				version: 'detect',
			},
		},
		rules: {
			...eslintJs.configs.recommended.rules,
			...tseslint.configs.recommended.rules,
			...pluginReact.configs.flat.recommended.rules,
			...pluginPrettier.configs.recommended.rules,
			'prettier/prettier': [
				'error',
				{
					printWidth: 80,
					trailingComma: 'es5',
					semi: true,
					jsxSingleQuote: true,
					singleQuote: true,
					useTabs: true,
					endOfLine: 'auto',
					'max-len': ['error', { code: 80 }],
					importOrder: [
						'^react(.*)$',
						'<THIRD_PARTY_MODULES>',
						'./types',
						'^[.](?!.*.(scss|css)$).*$',
						'(.*).(scss|css)$',
					],
					importOrderSeparation: true,
					importOrderSortSpecifiers: true,
				},
			],

			'@typescript-eslint/no-namespace': 'off',
			'no-duplicate-imports': 'error',
		},
	},
];
