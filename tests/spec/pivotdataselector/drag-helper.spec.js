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

/**
 * Whether igPivotDataSelector cannot take a data source on this page's jQuery because of a known defect
 * of the xplatform package: on jQuery 4, the OLAP data sources' `bindCollectionChanged` and
 * `unbindCollectionChanged` (`infragistics.olap.js`, 25.1.86), which the data selector calls when its
 * data source is initialized and when it is destroyed, call `$.isFunction`, which jQuery 4 removed, and
 * throw "$.isFunction is not a function". The defect is in the cross-platform build and is logged there
 * (Infragistics-Developer-Tools/dev-tools#4230), not here; while it lasts, the tests are skipped on
 * jQuery 4 (the job lists them as skipped), and they run again by themselves once the package no longer
 * throws. With no handlers to bind, the call changes nothing on the other jQuery lines. Any other error
 * is not covered and fails the tests.
 */
function dataSourceBlockedByXplatformDefect() {
    const dataSource = new $.ig.OlapFlatDataSource({ dataSource: people(), metadata: testCube() });
    try {
        dataSource.bindCollectionChanged({});
        return false;
    } catch (error) {
        return error instanceof TypeError && error.message.includes('$.isFunction is not a function');
    }
}

/** The helper of the draggable `$item`, made as jQuery UI makes it when a drag starts on `target`. */
function helperOf($item, target = $item[0]) {
    return $item.draggable('option', 'helper').call($item[0], { target });
}

// On jQuery 4 igPivotDataSelector cannot take a data source, a defect of the xplatform package (see
// dataSourceBlockedByXplatformDefect).
describe.skipIf(dataSourceBlockedByXplatformDefect())('igPivotDataSelector drag helper', () => {
    it('shows the caption of an item of its metadata tree as the item shows it', async () => {
        const $item = treeItem(await dataSelector());

        const $helper = helperOf($item);

        expect($helper.find('strong').text()).toBe(CAPTION);
        expect($helper.find('strong').children()).toHaveLength(0);
    });

    it('shows the caption of an item of its rows as the item shows it', async () => {
        const $item = rowsItem(await dataSelector());

        const $helper = helperOf($item, $item.find('span[data-role="caption"]')[0]);

        expect($helper.find('strong').text()).toBe(CAPTION);
        expect($helper.find('strong').children()).toHaveLength(0);
    });
});
