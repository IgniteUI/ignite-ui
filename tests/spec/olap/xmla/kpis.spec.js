// The KPIs of a cube in igOlapXmlaDataSource ($.ig.OlapXmlaDataSource), against a fake XMLA server
// (xmla.js) with the KPIs of `adventureWorksWithKpis()` (data.js): the Kpis branch of the metadata
// tree, a KPI's properties, the measures of its value, goal, status and trend, and their values in
// a result.
import { describe, expect, it } from 'vitest';
import { adventureWorksWithKpis } from '../data.js';
import { initialized, loadXmlaDataSource, resultCells, updated } from '../olap.js';
import { CATALOG, CUBE, crossJoin, cubeMetadataRequests, mdx, set, xmlaServer } from './xmla.js';

const $ = await loadXmlaDataSource();

const PRODUCT_MARGIN = ['Kpis', 'Financial Perspective', 'Maintain Overall Margins', 'Product Gross Profit Margin'];

/**
 * A data source of the Adventure Works cube with KPIs, initialized, its metadata tree, and the server
 * with the results `execute` (see `xmlaServer`).
 */
async function kpiDataSource(execute = {}) {
    const server = await xmlaServer({ catalogs: adventureWorksWithKpis(), execute });
    const dataSource = new $.ig.OlapXmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG, cube: CUBE });
    const tree = await initialized(dataSource);
    return { server, dataSource, tree };
}

/** The node of a metadata tree at a path of captions from its root. */
function treeNode(tree, path) {
    return path.reduce((parent, caption) => {
        const found = parent.children().find((child) => child.caption() === caption);
        if (!found) {
            throw new Error(`No ${caption} under ${parent.caption()}`);
        }
        return found;
    }, tree);
}

/** The KPIs under a node of the tree, in order, each as the path of its folders and its caption. */
function kpiPaths(node, folders = []) {
    return node.children().flatMap((child) => (child.item() instanceof $.ig.Kpi
        ? [[...folders, child.caption()].join(' / ')]
        : kpiPaths(child, [...folders, child.caption()])));
}

/** A KPI's measures as the children of its node show them: caption, unique name and kind. */
function kpiChildren(kpiNode) {
    return kpiNode.children().map((child) => ({
        caption: child.caption(),
        uniqueName: child.item().uniqueName(),
        kind: child.item() instanceof $.ig.KpiMeasure ? 'KpiMeasure' : 'Measure',
    }));
}

describe('igOlapXmlaDataSource: KPIs', () => {
    it('lists the KPIs of its cube under Kpis, after the measures, in their display folders', async () => {
        const { server, tree } = await kpiDataSource();

        expect(server.discovers()).toContain(`MDSCHEMA_KPIS CATALOG_NAME=${CATALOG} CUBE_NAME=${CUBE}`);
        expect(server.discovers().slice(2)).toEqual(cubeMetadataRequests());
        expect(tree.children().map((child) => child.caption())).toEqual(['Measures', 'Kpis', 'Date', 'Geography', 'Product', 'Promotion', 'Sales Territory']);
        const kpis = treeNode(tree, ['Kpis']);
        expect(kpis.item()).toBeInstanceOf($.ig.KpiDimension);
        // A display folder's levels are separated by a backslash; folders come first, each in order
        // of caption, then the KPIs, in order of caption.
        expect(kpiPaths(kpis)).toEqual([
            'Customer Perspective / Expand Customer Base / Growth in Customer Base',
            'Financial Perspective / Grow Revenue / Channel Revenue',
            'Financial Perspective / Grow Revenue / Internet Revenue',
            'Financial Perspective / Maintain Overall Margins / Net Income',
            'Financial Perspective / Maintain Overall Margins / Product Gross Profit Margin',
        ]);
    });

    it('reads the name, value, goal, status and trend of a KPI and the graphics of its status and trend', async () => {
        const { tree } = await kpiDataSource();

        const kpi = treeNode(tree, PRODUCT_MARGIN).item();

        expect(kpi).toBeInstanceOf($.ig.Kpi);
        expect({
            name: kpi.name(), uniqueName: kpi.uniqueName(), caption: kpi.caption(), measureGroupName: kpi.measureGroupName(),
            kpiDisplayFolder: kpi.kpiDisplayFolder(), kpiValue: kpi.kpiValue(), kpiGoal: kpi.kpiGoal(),
            kpiStatus: kpi.kpiStatus(), kpiStatusGraphic: kpi.kpiStatusGraphic(), kpiTrend: kpi.kpiTrend(),
            kpiTrendGraphic: kpi.kpiTrendGraphic(), kpiWeight: kpi.kpiWeight(),
        }).toEqual({
            name: 'Product Gross Profit Margin', uniqueName: 'Product Gross Profit Margin', caption: 'Product Gross Profit Margin',
            measureGroupName: 'Sales Summary', kpiDisplayFolder: 'Financial Perspective\\Maintain Overall Margins',
            kpiValue: '[Measures].[Gross Profit Margin]', kpiGoal: '[Measures].[Product Gross Profit Margin Goal]',
            kpiStatus: '[Measures].[Product Gross Profit Margin Status]', kpiStatusGraphic: 'Cylinder',
            kpiTrend: '[Measures].[Product Gross Profit Margin Trend]', kpiTrendGraphic: 'Status Arrow - Ascending', kpiWeight: '',
        });
    });

    it('shows the value and goal of a KPI under it as the measures of the cube they are, or as KPI measures', async () => {
        const { dataSource, tree } = await kpiDataSource();

        const productMargin = treeNode(tree, PRODUCT_MARGIN);

        expect(kpiChildren(productMargin)).toEqual([
            { caption: 'Value (Gross Profit Margin)', uniqueName: '[Measures].[Gross Profit Margin]', kind: 'Measure' },
            { caption: 'Goal', uniqueName: '[Measures].[Product Gross Profit Margin Goal]', kind: 'KpiMeasure' },
            { caption: 'Status', uniqueName: '[Measures].[Product Gross Profit Margin Status]', kind: 'KpiMeasure' },
            { caption: 'Trend', uniqueName: '[Measures].[Product Gross Profit Margin Trend]', kind: 'KpiMeasure' },
        ]);
        const [value, goal] = productMargin.children();
        expect(value.item(), 'the measure of the cube').toBe(dataSource.getMeasure('[Measures].[Gross Profit Margin]'));
        expect(goal.item().caption()).toBe('Product Gross Profit Margin Goal');
        // A goal that is a measure of the cube, and a value that is not.
        expect(kpiChildren(treeNode(tree, ['Kpis', 'Financial Perspective', 'Grow Revenue', 'Channel Revenue'])).slice(0, 2)).toEqual([
            { caption: 'Value (Reseller Sales Amount)', uniqueName: '[Measures].[Reseller Sales Amount]', kind: 'Measure' },
            { caption: 'Goal (Sales Amount Quota)', uniqueName: '[Measures].[Sales Amount Quota]', kind: 'Measure' },
        ]);
        expect(kpiChildren(treeNode(tree, ['Kpis', 'Financial Perspective', 'Maintain Overall Margins', 'Net Income']))[0]).toEqual(
            { caption: 'Value', uniqueName: '[Measures].[Net Income Value]', kind: 'KpiMeasure' },
        );
    });

    it('shows the status and trend of a KPI under it as KPI measures with their graphics', async () => {
        const { tree } = await kpiDataSource();

        const [, , status, trend] = treeNode(tree, PRODUCT_MARGIN).children();

        expect([status.caption(), status.item().caption(), status.item().graphic()]).toEqual(['Status', 'Product Gross Profit Margin Status', 'Cylinder']);
        expect([trend.caption(), trend.item().caption(), trend.item().graphic()]).toEqual(['Trend', 'Product Gross Profit Margin Trend', 'Status Arrow - Ascending']);
        const [, , channelStatus, channelTrend] = treeNode(tree, ['Kpis', 'Financial Perspective', 'Grow Revenue', 'Channel Revenue']).children();
        expect([channelStatus.item().graphic(), channelTrend.item().graphic()], 'the graphics of another KPI').toEqual(['Cylinder', 'Standard Arrow']);
    });

    it('asks for the values of a KPI as for any measures', async () => {
        const products = '[Product].[Product Categories]';
        const allProducts = `${products}.[All Products]`;
        const measures = ['Gross Profit Margin', 'Product Gross Profit Margin Goal', 'Product Gross Profit Margin Status', 'Product Gross Profit Margin Trend']
            .map((name) => `[Measures].[${name}]`);
        const statement = mdx({ columns: crossJoin(set(allProducts), set(...measures)) });
        // The server answers with the values of the calculated measures of the KPI.
        const { server, dataSource } = await kpiDataSource({
            [statement]: { columns: measures.map((measure) => [allProducts, measure]), cells: ['0.4134', '0.45', '-1', '1'] },
        });
        dataSource.addColumnItem(dataSource.getHierarchy(products));
        for (const measure of measures) {
            dataSource.addMeasureItem(dataSource.getMeasure(measure));
        }

        const result = await updated(dataSource);

        expect(server.statements()).toEqual([statement]);
        expect(resultCells(result).map(({ value }) => value)).toEqual(['0.4134', '0.45', '-1', '1']);
    });
});
