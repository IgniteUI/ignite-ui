// What the $.ig.formatter specs share: the product loaded with the regional settings they format
// with, and a switch of the global regional settings for one test.
import { afterEach, beforeEach } from 'vitest';
import { loadIgnite } from '#harness';

/**
 * Loads $.ig.formatter (infragistics.util.jquery) with the en-US, Bulgarian and Spanish regional
 * settings. Each regional file makes itself the global setting when it loads, so the page ends up
 * with Spanish; `useRegional` sets the one a test formats with.
 */
export function loadFormatter() {
    return loadIgnite({ modules: ['infragistics.util.jquery'], regional: ['en', 'bg', 'es'], theme: false });
}

/** Makes `name` (an entry of `$.ig.regional`) the global regional setting before each test. */
export function useRegional(name) {
    beforeEach(() => {
        window.jQuery.ig.util.changeGlobalRegional(name);
    });
    afterEach(() => {
        window.jQuery.ig.util.changeGlobalRegional('en-US');
    });
}
