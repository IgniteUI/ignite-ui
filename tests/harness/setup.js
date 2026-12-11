// Runs before every spec file (vitest.config.mjs → setupFiles).
import { afterAll, afterEach, beforeEach } from 'vitest';
import { cleanup, snapshotBody } from './fixture.js';
import { resetRemote, stopRemote } from './remote.js';

beforeEach(() => {
    snapshotBody();
});

afterEach(() => {
    resetRemote();
    cleanup();
});

afterAll(async () => {
    await stopRemote();
});
