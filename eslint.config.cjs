const globals = require('globals');
const stylistic = require('@stylistic/eslint-plugin');

module.exports = [
	{
		languageOptions: {
			ecmaVersion: 2015,
			sourceType: 'module',
			globals: {
				...globals.browser,
				...globals.commonjs,
				...globals.es2015,
			},
		},
		plugins: {
			'@stylistic': stylistic,
		},
		rules: {
			// ECMAScript 6
			// http://eslint.org/docs/rules/#ecmascript-6
			// ------------------------------------------
			'no-cond-assign': 'error', // eslint:recommended
			'no-irregular-whitespace': 'error', // eslint:recommended
			'no-unexpected-multiline': 'error', // eslint:recommended

			'no-console': 'error',
			'no-constant-condition': 'error',
			'no-control-regex': 'error',
			'no-debugger': 'error',
			'no-dupe-keys': 'error',
			'no-dupe-args': 'error',
			'no-duplicate-case': 'error',
			'no-empty': 'error',
			'no-empty-character-class': 'error',
			'no-ex-assign': 'error',
			'no-extra-boolean-cast': 'error',
			'@stylistic/no-extra-semi': 'error',
			'no-func-assign': 'error',
			'no-inner-declarations': ['error', 'functions'],
			'no-invalid-regexp': 'error',
			'no-unsafe-negation': 'error',
			'no-obj-calls': 'error',
			'no-regex-spaces': 'error',
			'no-sparse-arrays': 'error',
			'no-unreachable': 'error',
			'use-isnan': 'error',
			'valid-typeof': 'error',

			// Best Practices
			// http://eslint.org/docs/rules/#best-practices
			// --------------------------------------------

			'guard-for-in': 'error',
			'max-nested-callbacks': ['error', { max: 3 }],
			'no-caller': 'error',
			'no-extend-native': 'error',
			'no-extra-bind': 'error',
			'no-invalid-this': 'error',
			'@stylistic/no-multi-spaces': 'error',
			'no-multi-str': 'error',
			'no-new-wrappers': 'error',
			'no-throw-literal': 'error', // eslint:recommended
			'no-with': 'error',
			'consistent-return': 'error',
			'curly': ['error', 'all'],
			'eqeqeq': 'error',
			'no-alert': 'error',
			'no-eval': 'error',
			'no-fallthrough': 'error',
			'@stylistic/no-floating-decimal': 'error',
			'no-implied-eval': 'error',
			'no-iterator': 'error',
			'no-labels': 'error',
			'no-lone-blocks': 'error',
			'no-global-assign': 'error',
			'no-new': 'error',
			'no-new-func': 'error',
			'no-octal': 'error', // default
			'no-octal-escape': 'error',
			'no-proto': 'error',
			'no-redeclare': 'error', // default
			'no-return-assign': 'error',
			'no-script-url': 'error',
			'no-sequences': 'error',
			'no-unused-expressions': 'error',
			'radix': 'error',

			// Variables
			// http://eslint.org/docs/rules/#variables
			// ---------------------------------------
			'no-unused-vars': ['error', { args: 'after-used', argsIgnorePattern: '^_', caughtErrors: 'none' }], // check that all args are used¬
			'no-delete-var': 'error', // eslint:recommended
			'no-label-var': 'error',
			'no-shadow': 'error',
			'no-shadow-restricted-names': 'error',
			'no-undef': 'error', // default
			'no-undef-init': 'error',
			'no-undefined': 'error',

			// Stylistic Issues
			// http://eslint.org/docs/rules/#stylistic-issues
			// ----------------------------------------------
			'@stylistic/indent': ['error', 'tab', {
				SwitchCase: 1,
				// continuation indent
				VariableDeclarator: 1, // indent is multiplier * indent = 1 * 2
				MemberExpression: 2, // indent is multiplier * indent = 2 * 2
				FunctionDeclaration: { parameters: 2 },
				FunctionExpression: { parameters: 2 },
				CallExpression: { arguments: 2 },
			}],
			'@stylistic/block-spacing': ['error', 'always'],
			'@stylistic/list-style': ['error', {
				overrides: {
					'()': 'off',
					'<>': 'off',
					'[]': { singleLine: { spacing: 'never' } },
					'{}': { singleLine: { spacing: 'always' } },
				},
			}],
			'@stylistic/brace-style': 'error',
			'camelcase': 'error',
			'@stylistic/comma-spacing': 'error',
			'@stylistic/comma-style': 'error',
			'@stylistic/computed-property-spacing': 'error',
			'@stylistic/eol-last': 'error',
			'@stylistic/function-call-spacing': 'error',
			'@stylistic/key-spacing': 'error',
			'@stylistic/keyword-spacing': 'error',
			'new-cap': 'error',
			'no-array-constructor': 'error',
			'@stylistic/no-mixed-spaces-and-tabs': 'error', // eslint:recommended
			'@stylistic/no-multiple-empty-lines': ['error', { max: 2 }],
			'no-object-constructor': 'error',
			'@stylistic/no-trailing-spaces': 'error',
			'one-var': ['error', {
				var: 'never',
				let: 'never',
				const: 'never',
			}],
			'@stylistic/quote-props': ['error', 'consistent'],
			'@stylistic/semi-spacing': 'error',
			'@stylistic/semi': 'error',
			'@stylistic/space-in-parens': ['error', 'always'],
			'@stylistic/space-before-blocks': 'error',
			'@stylistic/space-before-function-paren': ['error', { named: 'never', anonymous: 'always' }],
			'@stylistic/spaced-comment': ['error', 'always'],
			'unicode-bom': 'warn',
			'@stylistic/new-parens': 'error',
			'no-nested-ternary': 'error',
			'@stylistic/space-infix-ops': 'error',
			'@stylistic/space-unary-ops': ['error', { words: true, nonwords: false }],
			'yoda': ['error', 'never'],

			'@stylistic/arrow-parens': ['error', 'always'],

			// parens are optional but recommended.
			// ESLint doesn't support a *consistent*
			// setting so "always" is used.
			'constructor-super': 'error', // eslint:recommended
			'@stylistic/generator-star-spacing': ['error', 'after'],
			'no-new-native-nonconstructor': 'error', // eslint:recommended
			'no-this-before-super': 'error', // eslint:recommended
			'no-var': 'error',
			'prefer-rest-params': 'error',
			'prefer-spread': 'error',
			'@stylistic/rest-spread-spacing': 'error',
			'@stylistic/yield-star-spacing': ['error', 'after'],
			'object-shorthand': ['error', 'always', { 'avoidQuotes': true }],

			'@stylistic/comma-dangle': ['error', {
				'arrays': 'never',
				'objects': 'always-multiline',
				'imports': 'never',
				'exports': 'never',
				'functions': 'never',
			}],
			'@stylistic/quotes': ['error', 'single'],
		},
	},
];
