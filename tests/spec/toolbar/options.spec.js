// igToolbar's size options.
import { describe, expect, it } from 'vitest';
import { mount } from '#harness';
import { buttonItem, loadToolbar } from './toolbar.js';

await loadToolbar();

describe('igToolbar options', () => {
    it.each([
        ['when it is created', () => mount('igToolbar', { items: [buttonItem('Bold')], width: 100, height: 200 })],
        ['after it has rendered', () => mount('igToolbar', { items: [buttonItem('Bold')] })
            .igToolbar('option', 'width', 100)
            .igToolbar('option', 'height', 200)],
    ])('takes the width and height set %s', (_, create) => {
        const $toolbar = create();

        expect($toolbar.igToolbar('option', 'width')).toBe(100);
        expect($toolbar.igToolbar('option', 'height')).toBe(200);
        expect($toolbar.width()).toBe(100);
        expect($toolbar.height()).toBe(200);
    });
});
