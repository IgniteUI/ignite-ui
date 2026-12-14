// ESLint for the controls, their tests and the product build: `npm run lint`, and
// `npm run lint -- --fix` for what can be fixed automatically. It replaces JSHint (.jshintrc) and
// JSCS (.jscsrc).
//
// Two kinds of code, with their own rules:
// - The shipped sources in src/: ES5 scripts in UMD wrappers that customers load through script
//   tags, without a transpiler. Correctness comes from ESLint's recommended rules and what
//   .jshintrc enabled; the style is the JSCS jQuery preset with the overrides .jscsrc had.
//   Indentation is not checked: JSCS never did, and the files mix continuation styles.
// - The build scripts, the Vitest configuration, specs, harness and test data: ES modules for
//   Node and the browser, with 4-space indentation and single quotes.
import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';

const shippedSources = {
    ...js.configs.recommended.rules,

    // Recommended rules adjusted for this code base.
    // Parameters document the signatures of widget methods and event handlers.
    'no-unused-vars': ['error', { vars: 'all', args: 'none', caughtErrors: 'none' }],
    // A comment between two empty cases is not a fallthrough.
    'no-fallthrough': ['error', { allowEmptyCase: true }],
    // obj.hasOwnProperty(key) on plain objects and records is safe here.
    'no-prototype-builtins': 'off',
    // Variables are declared with an initial value at the top of a function and assigned later.
    'no-useless-assignment': 'off',
    // The rule wants `new Error(message, { cause })`, which ES5 does not have.
    'preserve-caught-error': 'off',

    // What .jshintrc enabled, and JSHint warnings that were on by default.
    'camelcase': 'error',
    'curly': 'error',
    'eqeqeq': 'error',
    // Public names that do not follow the rule: jQuery's $.Deferred(), two functions of $.ig.util, and
    // the classes named after their widget ($.ig.igValidatorRequiredRule).
    'new-cap': ['error', {
        capIsNewExceptions: ['Deferred', 'GetEditorProvider', 'IMEtoENNumbersMapping', 'IMEtoNumberString'],
        newIsCapExceptions: ['addDays'],
        newIsCapExceptionPattern: '^\\$\\.ig\\.ig[A-Z]',
    }],
    'no-bitwise': 'error',
    'no-caller': 'error',
    'no-eval': 'error',
    'no-implied-eval': 'error',
    'no-loop-func': 'error',
    'no-new-func': 'error',
    'no-unused-expressions': 'error',
    'no-use-before-define': 'error',
    '@stylistic/wrap-iife': ['error', 'any'],

    // The JSCS jQuery preset with the .jscsrc overrides: no spaces required inside parentheses,
    // no line-ending check, spaces inside brackets except next to another bracket or brace.
    'dot-notation': ['error', { allowPattern: '^[a-z]+(_[a-z]+)+$' }],
    'no-multi-str': 'error',
    'no-with': 'error',
    '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
    '@stylistic/comma-dangle': ['error', 'never'],
    '@stylistic/comma-spacing': 'error',
    '@stylistic/comma-style': 'error',
    '@stylistic/computed-property-spacing': ['error', 'always'],
    '@stylistic/eol-last': 'error',
    '@stylistic/function-call-spacing': 'error',
    '@stylistic/key-spacing': 'error',
    '@stylistic/keyword-spacing': 'error',
    '@stylistic/lines-around-comment': ['error', {
        beforeLineComment: true,
        beforeBlockComment: false,
        allowBlockStart: true,
        allowObjectStart: true,
    }],
    '@stylistic/list-style': ['error', {
        singleLine: { spacing: 'always' },
        multiLine: { minItems: 0 },
        overrides: { '()': 'off' },
    }],
    // JSCS counted a tab as one column. A property whose value is one long string (CSS classes,
    // markup) may exceed the limit.
    '@stylistic/max-len': ['error', {
        code: 100,
        tabWidth: 1,
        ignoreComments: true,
        ignoreUrls: true,
        ignoreRegExpLiterals: true,
        ignorePattern: '^\\s*("[\\w$]+"|[\\w$]+): "[^"]*",?(\\s*//.*)?$',
    }],
    '@stylistic/no-mixed-spaces-and-tabs': ['error', 'smart-tabs'],
    '@stylistic/no-multiple-empty-lines': ['error', { max: 1 }],
    '@stylistic/no-trailing-spaces': 'error',
    '@stylistic/operator-linebreak': ['error', 'after'],
    '@stylistic/quotes': ['error', 'double', { avoidEscape: true }],
    '@stylistic/semi': 'error',
    '@stylistic/semi-spacing': 'error',
    '@stylistic/space-before-blocks': 'error',
    '@stylistic/space-infix-ops': 'error',
    '@stylistic/space-unary-ops': 'error',
};

const modernCode = {
    ...js.configs.recommended.rules,
    // `({ omitted, ...rest }) => rest` leaves out a property.
    'no-unused-vars': ['error', { ignoreRestSiblings: true }],
    '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
    '@stylistic/comma-dangle': ['error', 'always-multiline'],
    '@stylistic/comma-spacing': 'error',
    '@stylistic/eol-last': 'error',
    '@stylistic/indent': ['error', 4, { SwitchCase: 1 }],
    '@stylistic/key-spacing': 'error',
    '@stylistic/keyword-spacing': 'error',
    '@stylistic/no-multiple-empty-lines': ['error', { max: 2 }],
    '@stylistic/no-trailing-spaces': 'error',
    '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
    '@stylistic/semi': 'error',
    '@stylistic/space-before-blocks': 'error',
    '@stylistic/space-infix-ops': 'error',
};

export default [
    {
        ignores: [
            'dist/', 'coverage/', 'test-results/',
            // Not covered here: the wrappers, the apps and the samples.
            'apps/', 'demos/', 'packages/', 'samples/',
            // The Grunt and karma tooling and the QUnit tests it runs, until they are replaced.
            'Gruntfile.js', 'karma.conf.js', 'build/Reporter*.js', 'build/packages/', 'tests/unit/', 'tests/test-patch.js',
        ],
    },
    {
        linterOptions: {
            reportUnusedDisableDirectives: 'error',
            reportUnusedInlineConfigs: 'error',
        },
    },
    {
        files: ['src/**/*.js'],
        plugins: { '@stylistic': stylistic },
        languageOptions: {
            ecmaVersion: 5,
            sourceType: 'script',
            globals: { ...globals.browser, ...globals.jquery, ...globals.amd },
        },
        rules: shippedSources,
    },
    {
        // Localized strings and regional settings: one string or list per line, and the resource keys are
        // part of the public API.
        files: ['src/**/i18n/**/*.js'],
        rules: {
            'camelcase': 'off',
            '@stylistic/max-len': 'off',
        },
    },
    {
        files: ['**/*.mjs', 'tests/{data,harness,spec}/**/*.js'],
        plugins: { '@stylistic': stylistic },
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.node, ...globals.browser },
        },
        rules: modernCode,
    },
];
