// $.ig.util.ajax: the request helper of the controls that load and save data themselves.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

describe('$.ig.util.ajax', () => {
    // #2304: jQuery 4 removed $.support.cors, which was true in every browser it supports.
    it('sends a cross-domain request when jQuery has no $.support.cors', () => {
        const hasCors = 'cors' in $.support;
        const cors = $.support.cors;
        // No request leaves the page: $.ajax only records what it is called with.
        const ajax = vi.spyOn($, 'ajax').mockImplementation(() => {});

        delete $.support.cors;
        try {
            $.ig.util.ajax('/util-ajax-test', 'text/plain', null, 'GET');

            expect(ajax).toHaveBeenCalledTimes(1);
            expect(ajax.mock.calls[0][0].crossDomain).toBe(true);
        } finally {
            ajax.mockRestore();
            if (hasCors) {
                $.support.cors = cors;
            }
        }
    });
});
