// Runs before every spec file (vitest.config.mjs → setupFiles).
import { afterAll, afterEach, beforeEach } from 'vitest';
import { endClipboardTurn } from './clipboard.js';
import { cleanup, snapshotBody } from './fixture.js';
import { parkPointer } from './input.js';
import { resetRemote, stopRemote } from './remote.js';

// Before the spec file is imported, as some create widgets at their top level.
await parkPointer();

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
