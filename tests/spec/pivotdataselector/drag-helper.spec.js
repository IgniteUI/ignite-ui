// The helper igPivotDataSelector shows under the pointer while an item is dragged, from its metadata
// tree or from its rows, columns, filters and measures: a box with the item's caption.
import { describe, expect, it, vi } from 'vitest';
import { fixture, loadIgnite, track } from '#harness';
import { people, testCube } from '../olap/data.js';
import { FLAT_DATA_SOURCE } from '../olap/olap.js';

const $ = await loadIgnite({ modules: ['igPivotDataSelector', ...FLAT_DATA_SOURCE] });

// Thousands of dollars, as finance writes it. In a replacement string, "$'" stands for the text after
// the match.
const CAPTION = 'Revenue ($\'000)';

/**
 * An igPivotDataSelector over the test cube whose first hierarchy is captioned CAPTION and is on the
 * rows; resolves with it once its metadata tree and its rows show that hierarchy.
 */
async function dataSelector() {
    const metadata = testCube();
    metadata.cube.dimensions[0].hierarchies[0].caption = CAPTION;
    const dataSource = new $.ig.OlapFlatDataSource({ dataSource: people(), metadata, rows: '[DName1].[HName1]' });
    const $selector = $('<div>').appendTo(fixture());
    track($selector, 'igPivotDataSelector');
    $selector.igPivotDataSelector({ dataSource });
    await vi.waitFor(() => {
        expect(treeItem($selector)).toHaveLength(1);
        expect(rowsItem($selector)).toHaveLength(1);
    });
    return $selector;
}

/** The hierarchy captioned CAPTION in the metadata tree of `$selector`. */
function treeItem($selector) {
    return $selector.find('.ui-igpivotdataselector-metadata .ui-igpivot-metadataitem[data-type="Hierarchy"]')
        .filter((index, element) => $(element).text() === CAPTION);
}

/** The hierarchy on the rows of `$selector`, the only item of its rows, columns, filters and measures. */
function rowsItem($selector) {
    return $selector.find('.ui-igpivotdataselector-dropareas .ui-igpivot-metadataitem');
}

/** The helper of the draggable `$item`, made as jQuery UI makes it when a drag starts on `target`. */
function helperOf($item, target = $item[0]) {
    return $item.draggable('option', 'helper').call($item[0], { target });
}

describe('igPivotDataSelector drag helper', () => {
    // Known bug PIVOT-JQUERY4-DATASOURCE, #2546 (tests/README.md): on jQuery 4 the data selector cannot
    // initialize its data source, so the test fails before it reaches the helper.
    it('shows the caption of an item of its metadata tree as the item shows it', async () => {
        const $item = treeItem(await dataSelector());

        const $helper = helperOf($item);

        expect($helper.find('strong').text()).toBe(CAPTION);
        expect($helper.find('strong').children()).toHaveLength(0);
    });

    // Known bug PIVOT-JQUERY4-DATASOURCE, #2546 (tests/README.md): on jQuery 4 the data selector cannot
    // initialize its data source, so the test fails before it reaches the helper.
    it('shows the caption of an item of its rows as the item shows it', async () => {
        const $item = rowsItem(await dataSelector());

        const $helper = helperOf($item, $item.find('span[data-role="caption"]')[0]);

        expect($helper.find('strong').text()).toBe(CAPTION);
        expect($helper.find('strong').children()).toHaveLength(0);
    });
});
