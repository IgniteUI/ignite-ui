// Vitest configuration for the packages/igniteui tests. They run in a real browser (Chromium,
// driven by Playwright) because the controls measure and render DOM. See Tests/README.md.
//
//   npm test                 run once, headless
//   npm run test:watch       re-run on change, with the browser visible
//   npm run test:coverage    run once and report coverage of Source/ClientUI
//
// JQUERY=4 (or 3, 1.9, a comma-separated list, or all) picks the jQuery line; see
// Tests/harness/server/jquery.mjs.
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';
import { selectJQueryLines } from './Tests/harness/server/jquery.mjs';
import { igniteCommands, igniteTestServer } from './Tests/harness/server/plugin.mjs';

export default defineConfig({
    plugins: [igniteTestServer()],
    optimizeDeps: {
        // Pre-bundled up front so the first spec that fakes remote data does not make Vite
        // re-optimize and reload the page mid-run.
        include: ['msw', '@mswjs/interceptors', '@mswjs/interceptors/presets/browser'],
    },
    test: {
        include: ['Tests/spec/**/*.spec.js'],
        setupFiles: ['Tests/harness/setup.js'],
        // Rendering a grid is quick, but some specs wait on product timers and remote responses.
        testTimeout: 15000,
        browser: {
            enabled: true,
            provider: playwright({
                actionTimeout: 5000,
                // Playwright starts headless Chromium with --hide-scrollbars, and scrollbars then
                // take no room. The controls size and pad their parts for the scrollbars, so the
                // tests run with scrollbars as users see them.
                launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] },
            }),
            headless: true,
            instances: [{ browser: 'chromium' }],
            viewport: { width: 1280, height: 1024 },
            commands: igniteCommands,
            screenshotFailures: false,
        },
        projects: selectJQueryLines().map((line) => ({
            extends: true,
            test: {
                name: `jquery-${line}`,
                provide: { jquery: line },
            },
        })),
        coverage: {
            provider: 'v8',
            include: ['Source/ClientUI/js/**/*.js'],
            // The locale files are data, not logic, and most of them are never loaded by a test.
            exclude: ['Source/ClientUI/js/modules/i18n/**'],
            // json-summary and json feed the coverage report CI posts on pull requests.
            reporter: ['text-summary', 'html', 'lcov', 'json-summary', 'json'],
            reportsDirectory: 'coverage',
            // Tests for known product bugs fail on purpose (Tests/README.md), so a red run is
            // normal and must still produce the report.
            reportOnFailure: true,
        },
    },
});
