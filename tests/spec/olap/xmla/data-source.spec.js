// igOlapXmlaDataSource ($.ig.OlapXmlaDataSource) against a fake XMLA server (xmla.js): initializing
// it, and choosing its catalog, cube and measure group, with the requests it sends for each.
import { describe, expect, it } from 'vitest';
import {
    axisNames, axisTuples, initialized, loadXmlaDataSource, resultCells, settle, uniqueNames, xmlaDataSource,
} from '../olap.js';
import { CATALOG, CUBE, crossJoin, cubeMetadataRequests, mdx, set, soapFault, xmlaServer, xmlResponse } from './xmla.js';

const $ = await loadXmlaDataSource();

const names = (elements) => elements.map((element) => element.name());
const captions = (treeItems) => treeItems.map((treeItem) => treeItem.caption());

describe('igOlapXmlaDataSource: initialization', () => {
    it('asks only for the catalogs when it has no catalog, and resolves without a metadata tree', async () => {
        const server = await xmlaServer();
        const dataSource = new $.ig.OlapXmlaDataSource({ serverUrl: '/xmla' });
        expect(dataSource.isInitialized()).toBe(false);

        const tree = await initialized(dataSource);

        expect(tree).toBeNull();
        expect(dataSource.isInitialized()).toBe(true);
        expect(names(dataSource.catalogs())).toEqual([CATALOG]);
        expect(server.discovers()).toEqual(['DBSCHEMA_CATALOGS']);
    });

    it('loads the cubes of its catalog and the metadata of its cube', async () => {
        const server = await xmlaServer();
        const dataSource = new $.ig.OlapXmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG, cube: CUBE });

        const tree = await initialized(dataSource);

        expect(server.discovers()).toEqual(['DBSCHEMA_CATALOGS', `MDSCHEMA_CUBES CATALOG_NAME=${CATALOG}`, ...cubeMetadataRequests()]);
        expect(dataSource.isInitialized()).toBe(true);
        expect(names(dataSource.catalogs())).toEqual([CATALOG]);
        expect(dataSource.catalog().name()).toBe(CATALOG);
        expect(names(dataSource.cubes())).toEqual([CUBE, 'Mined Customers']);
        expect(dataSource.cube().name()).toBe(CUBE);
        expect(names(dataSource.measureGroups())).toEqual(['Reseller Sales', 'Internet Sales', 'Internet Customers', 'Sales Targets']);
        expect(dataSource.metadataTree()).toBe(tree);
        expect(captions(tree.children())).toEqual(['Measures', 'Date', 'Geography', 'Product', 'Promotion', 'Sales Territory']);
        expect(server.statements(), 'nothing on its axes').toEqual([]);
    });

    it('puts the hierarchies, members and measures of its options on its axes, and asks for their result', async () => {
        const products = '[Product].[Product Categories]';
        const calendar = '[Date].[Calendar]';
        const territories = '[Sales Territory].[Sales Territory]';
        const helmets = `${products}.[Subcategory].&[Helmets]`;
        const fenders = `${products}.[Subcategory].&[Fenders]`;
        const bikes = `${products}.[Category].&[Bikes]`;
        const year2002 = `${calendar}.[Calendar Year].&[CY 2002]`;
        const year2003 = `${calendar}.[Calendar Year].&[CY 2003]`;
        const statement = mdx({
            columns: set(`${products}.[All Products]`),
            rows: crossJoin(set(`${calendar}.[All Periods]`), set(`${territories}.[All Sales Territories]`)),
            subselect: { columns: set(helmets, fenders, bikes), rows: set(year2002, year2003) },
            where: '[Measures].[Internet Order Count]',
        });
        const server = await xmlaServer({
            execute: {
                [statement]: { columns: [[`${products}.[All Products]`]], rows: [[`${calendar}.[All Periods]`, `${territories}.[All Sales Territories]`]], cells: [[1520]] },
            },
        });

        const dataSource = await xmlaDataSource({
            serverUrl: '/xmla', catalog: CATALOG, cube: CUBE,
            rows: `${calendar}{${year2002}, ${year2003}}, ${territories}`,
            columns: `${products}{${helmets}, ${fenders}, ${bikes}}`,
            measures: '[Measures].[Internet Order Count]',
        });

        expect(uniqueNames(dataSource.rowAxis())).toEqual([calendar, territories]);
        expect(uniqueNames(dataSource.columnAxis())).toEqual([products]);
        expect(uniqueNames(dataSource.measures())).toEqual(['[Measures].[Internet Order Count]']);
        // The members of the hierarchies with selected members are loaded before the result.
        expect(server.discovers().slice(9)).toEqual([
            `MDSCHEMA_MEMBERS CATALOG_NAME=${CATALOG} CUBE_NAME=${CUBE} HIERARCHY_UNIQUE_NAME=${products}`,
            `MDSCHEMA_MEMBERS CATALOG_NAME=${CATALOG} CUBE_NAME=${CUBE} HIERARCHY_UNIQUE_NAME=${calendar}`,
        ]);
        expect(server.statements()).toEqual([statement]);
        const result = dataSource.result();
        expect(axisNames(result)).toEqual(['Axis0', 'Axis1', 'SlicerAxis']);
        expect(axisTuples(result, 0)).toEqual([[`${products}.[All Products]`]]);
        expect(axisTuples(result, 1)).toEqual([[`${calendar}.[All Periods]`, `${territories}.[All Sales Territories]`]]);
        expect(resultCells(result)).toEqual([{ ordinal: 0, value: '1520' }]);
    });

    it('fails to initialize when the server answers with a fault, and stays uninitialized', async () => {
        await xmlaServer({
            answer: () => xmlResponse(soapFault("The 'DBSCHEMACATALOGS' request type was not recognized by the server.")),
        });
        const dataSource = new $.ig.OlapXmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG });

        await expect(initialized(dataSource)).rejects.toThrow("The 'DBSCHEMACATALOGS' request type was not recognized by the server.");

        expect(dataSource.isInitialized()).toBe(false);
        expect(dataSource.catalogs()).toEqual([]);
    });
});

describe('igOlapXmlaDataSource: catalog, cube and measure group', () => {
    it('loads the cubes of the catalog it is set to', async () => {
        const server = await xmlaServer();
        const dataSource = await xmlaDataSource({ serverUrl: '/xmla' });

        const cubes = await settle(dataSource.setCatalog(CATALOG));

        expect(server.discovers()).toEqual(['DBSCHEMA_CATALOGS', `MDSCHEMA_CUBES CATALOG_NAME=${CATALOG}`]);
        expect(names(cubes)).toEqual([CUBE, 'Mined Customers']);
        expect(names(dataSource.cubes())).toEqual([CUBE, 'Mined Customers']);
        expect(dataSource.catalog().name()).toBe(CATALOG);
    });

    it('loads the metadata of the cube it is set to', async () => {
        const server = await xmlaServer();
        const dataSource = await xmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG });
        expect(dataSource.metadataTree()).toBeNull();

        const tree = await settle(dataSource.setCube(CUBE));

        expect(server.discovers().slice(2)).toEqual(cubeMetadataRequests());
        expect(dataSource.cube().name()).toBe(CUBE);
        expect(dataSource.metadataTree()).toBe(tree);
        expect(captions(tree.children())).toEqual(['Measures', 'Date', 'Geography', 'Product', 'Promotion', 'Sales Territory']);
        expect(names(dataSource.measureGroups())).toEqual(['Reseller Sales', 'Internet Sales', 'Internet Customers', 'Sales Targets']);
    });

    it('shows only the dimensions and measures of the measure group it is set to', async () => {
        const server = await xmlaServer();
        const dataSource = await xmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG, cube: CUBE });
        const requests = server.requests.length;

        const tree = await settle(dataSource.setMeasureGroup('Sales Targets'));

        expect(dataSource.measureGroup().name()).toBe('Sales Targets');
        expect(dataSource.metadataTree()).toBe(tree);
        expect(captions(tree.children())).toEqual(['Measures', 'Date', 'Sales Territory']);
        const [measuresFolder] = tree.children();
        expect(captions(measuresFolder.children())).toEqual(['Sales Targets']);
        expect(captions(measuresFolder.children()[0].children())).toEqual(['Sales Amount Quota']);
        expect(names(dataSource.measureGroups()), 'all the measure groups of the cube').toEqual(['Reseller Sales', 'Internet Sales', 'Internet Customers', 'Sales Targets']);
        expect(server.requests.length, 'what it needs was loaded with the cube').toBe(requests);
    });
});
