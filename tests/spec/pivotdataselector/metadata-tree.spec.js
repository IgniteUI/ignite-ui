// The metadata tree of igPivotDataSelector: an item for the cube, its measures, dimensions and hierarchies,
// each with an icon in front of its caption.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { people, testCube } from '../olap/data.js';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE } from '../olap/olap.js';

const $ = await loadIgnite({ modules: ['igPivotDataSelector', ...FLAT_DATA_SOURCE] });

// On jQuery 4 igPivotDataSelector cannot take a data source, a defect of the xplatform package (see
// collectionBindingBlockedByXplatformDefect).
describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotDataSelector metadata tree', () => {
    // https://github.com/IgniteUI/ignite-ui/issues/2571: with jQuery 3.5 and later the caption was inside the icon,
    // which is 16 pixels wide, so the icon lay over the caption.
    it('shows the icon of an item in front of its caption', () => {
        const dataSource = new $.ig.OlapFlatDataSource({ dataSource: people(), metadata: testCube() });
        const $selector = mount('igPivotDataSelector', { dataSource });

        const $item = $selector.find('.ui-igpivotdataselector-metadata [data-name="[DName2]"]');
        const $icon = $item.children('.dimension');

        expect($item.text()).toBe('Caption2');
        expect($icon.text()).toBe('');
        // The caption is the text next to the icon.
        const caption = document.createRange();
        caption.selectNodeContents($icon[0].nextSibling);
        expect(caption.getBoundingClientRect().left).toBeGreaterThanOrEqual($icon[0].getBoundingClientRect().right);
    });
});
