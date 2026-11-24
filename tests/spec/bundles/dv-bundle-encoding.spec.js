// What infragistics.dv.js carries of the QR code's character encodings (dev-tools#4210).
//
// The QR code encodes text with the encodings of js/modules/encoding/: `infragistics.encoding.core.js`
// holds the base types, and each `infragistics.encoding_<name>.js` (Shift_JIS, GB2312, …) builds on
// them and is loaded by a page on its own, after the combined files. The loader pulls
// `encoding.core` in through the AMD dependencies of the barcode module, but a page with the combined
// files has only what the bundles carry, so the dv bundle has to carry it.
//
// The page is built from the bundle lists of build/bundles.mjs, in their order and with no dependency
// resolution (`loadBundles`), and not with `loadIgnite`, which would add `encoding.core` itself.
import { describe, expect, it } from 'vitest';
import { loadBundles, mount, uniqueId } from '#harness';

const SHIFT_JIS = 'modules/encoding/infragistics.encoding_shift_jis';
// Shift_JIS is ECI 20 in the QR code specification.
const ECI_SHIFT_JIS = 20;

await loadBundles({ bundles: ['core', 'dv'] });

/** An igQRCodeBarcode in the fixture, once it has drawn. */
async function createQRCode(options) {
    const $barcode = mount('igQRCodeBarcode', { width: '200px', height: '200px', ...options }, { id: uniqueId('qr') });
    await expect.poll(() => $barcode.find('canvas').length).toBeGreaterThan(0);
    return $barcode;
}

describe('igQRCodeBarcode on a page with the combined core and dv files', () => {
    // The only test of the file: a QR code drawn earlier on the page hides the missing types, so the
    // first one drawn has to be the one that needs them.
    it('draws text in an encoding loaded after the dv file', async () => {
        // Loaded in the test, and not above, so that a failure of the encoding file fails this test.
        await loadBundles({ bundles: ['core', 'dv'], then: [SHIFT_JIS] });

        const $barcode = await createQRCode({ data: '漢字テスト日本語', eciNumber: ECI_SHIFT_JIS });

        expect($barcode.data('igQRCodeBarcode')._qRCodeBarcode.eciNumber()).toBe(ECI_SHIFT_JIS);
    });
});
