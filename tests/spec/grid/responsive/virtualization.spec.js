// igGridResponsive and virtualization: a grid with fixed virtualization refuses the feature.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';

const $ = await loadIgnite({ modules: ['igGridResponsive'] });

describe('igGridResponsive with fixed virtualization', () => {
    // Bug 187174: the responsive feature does not work with fixed virtualization, so the grid
    // refuses it when it is created instead of rendering.
    it('throws when the grid is created', async () => {
        const message = $.ig.igGridResponsive.locale.fixedVirualizationNotSupported;
        expect(message, 'the localized message').toMatch(/virtualization/);

        await expect(createGrid({
            autoGenerateColumns: false,
            width: '400px',
            height: '400px',
            virtualization: true,
            virtualizationMode: 'fixed',
            columns: productColumns(),
            dataSource: products(),
            features: [{ name: 'Responsive' }],
        })).rejects.toThrow(new Error(message));
    });
});
