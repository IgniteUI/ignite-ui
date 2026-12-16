// Runs before every spec file (vitest.config.mjs → setupFiles).
import { afterAll, afterEach, beforeEach } from 'vitest';
import { endClipboardTurn } from './clipboard.js';
import { cleanup, snapshotBody } from './fixture.js';
import { resetRemote, stopRemote } from './remote.js';

beforeEach(() => {
    snapshotBody();
});

afterEach(async () => {
    // First, so that a test that failed between its copy and its paste keeps no other spec file waiting.
    await endClipboardTurn();
    resetRemote();
    cleanup();
});

afterAll(async () => {
    await stopRemote();
});
