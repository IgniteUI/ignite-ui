// Data for the OLAP specs: flat data from the old pages' metadata.js and carData.js, and the catalogs
// of the fake XMLA server (`adventureWorks`). Every export is a function that returns fresh objects:
// igOlapFlatDataSource writes into the options it is given (it replaces their `dataSource` with a
// $.ig.DataSource), so no two data sources share them.

/** Two people, the items of the test cube. */
export function people() {
    return [{ name: 'name1', age: 30 }, { name: 'name2', age: 33 }];
}

/** A level of the test cube's hierarchies: LName1 has one member, All Names; LName2 a member per name. */
function nameLevels() {
    return [
        { name: 'LName1', caption: 'Caption1', memberProvider: () => 'All Names' },
        { name: 'LName2', caption: 'Caption2', memberProvider: (item) => item.name },
    ];
}

/**
 * The metadata of the test cube (`testMetadata.cube.full` of the old pages): the cube CubeName,
 * captioned CubeCaption; the measures Name1, Name2 and Name3 (captioned Caption1 to Caption3, with
 * aggregators that return nothing); the dimension DName1 with the hierarchies HName1 and HName2, and
 * the dimension DName2 with a hierarchy HName2. Every hierarchy has the levels LName1 (All Names)
 * and LName2 (the names).
 */
export function testCube() {
    const noValue = () => undefined;
    return {
        cube: {
            name: 'CubeName',
            caption: 'CubeCaption',
            measuresDimension: {
                measures: [
                    { caption: 'Caption1', name: 'Name1', aggregator: noValue, displayFolder: 'Folder1\\Folder1' },
                    { caption: 'Caption2', name: 'Name2', aggregator: noValue, displayFolder: 'Folder2\\Folder2' },
                    { caption: 'Caption3', name: 'Name3', aggregator: noValue, displayFolder: 'Folder3\\Folder3' },
                ],
            },
            dimensions: [
                {
                    caption: 'Caption1', name: 'DName1',
                    hierarchies: [
                        { caption: 'Caption1', name: 'HName1', levels: nameLevels(), displayFolder: 'Folder1\\Folder1' },
                        { caption: 'Caption2', name: 'HName2', levels: nameLevels(), displayFolder: 'Folder2\\Folder2' },
                    ],
                },
                {
                    caption: 'Caption2', name: 'DName2',
                    hierarchies: [
                        { caption: 'Caption3', name: 'HName2', levels: nameLevels(), displayFolder: 'Folder3\\Folder3' },
                    ],
                },
            ],
        },
    };
}

const CAR_SALES = [
    ['AlanS', 'Vw', 'Polo', 50, 265.5],
    ['AlanS', 'Vw', 'Bora', 20, null],
    ['AlanS', 'Vw', 'Bora', 30, null],
    ['EdwardE', 'Mercedes', 'C200', 40, null],
    ['JennyC', 'Hyundai', 'Sonata', 20, 450.5],
    ['JennyC', 'Renault', 'Laguna', 35, 805.5],
    ['JennyC', 'Hyundai', 'Elantra', 25, null],
    ['JohnD', 'Vw', 'Polo', 40, 80],
    ['JohnD', 'Vw', 'Polo', 15, 75.5],
    ['JohnD', 'Opel', 'Vectra', 25, 4250],
    ['LidiaP', 'Ford', 'Fiesta', 40, null],
    ['LidiaP', 'Ferrari', 'Enzo', 50, null],
    ['LidiaP', 'Ferrari', 'Enzo', 40, 720.55],
    ['MaryJ', 'Opel', 'Vectra', 25, 505.15],
    ['MaryJ', 'Opel', 'Vectra', 70, null],
    ['MaryJ', 'Opel', 'Corsa', 35, null],
    ['PeterB', 'Renault', 'Laguna', 80, null],
    ['PeterB', 'Renault', 'Laguna', 45, 505.15],
    ['PeterB', 'Renault', 'Laguna', 15, null],
    ['PeterB', 'Renault', 'Laguna', 10, null],
];

/**
 * 20 car sales of the old carData.js, with the fields the tests use: the Seller, the Vehicle sold
 * ({ Brand, Model }), the Units and the Interest, which is null for 11 of them.
 */
export function carSales() {
    return CAR_SALES.map(([Seller, Brand, Model, Units, Interest]) => ({ Seller, Vehicle: { Brand, Model }, Units, Interest }));
}

/** Three sales of the old sorting page: name1 sold 100 in the US, name2 11 in BG, name3 230 in FR. */
export function regionSales() {
    return [
        { name: 'name1', value: 100, region: 'US' },
        { name: 'name2', value: 11, region: 'BG' },
        { name: 'name3', value: 230, region: 'FR' },
    ];
}

/**
 * The metadata of the sales cube of the old sorting page: SampleCube with the measure Value (the
 * sum of the sales' values); the dimension Name with the hierarchy Name (All Names, then the names);
 * and the dimension Region with the hierarchies Region (All Regions, then the regions) and Regions,
 * which has a single level, the regions.
 */
export function salesCube() {
    return {
        cube: {
            name: 'SampleCube',
            caption: 'Sample Data',
            measuresDimension: {
                measures: [{ caption: 'Value', name: 'Value', aggregator: (items) => items.reduce((sum, item) => sum + item.value, 0) }],
            },
            dimensions: [
                {
                    caption: 'Name', name: 'Name',
                    hierarchies: [{
                        caption: 'Name', name: 'Name',
                        levels: [
                            { name: 'AllNames', caption: 'All Names', memberProvider: () => 'All Names' },
                            { name: 'Name', caption: 'Name', memberProvider: (item) => item.name },
                        ],
                    }],
                },
                {
                    caption: 'Region', name: 'Region',
                    hierarchies: [
                        {
                            caption: 'Region', name: 'Region',
                            levels: [
                                { name: 'AllRegions', caption: 'All Regions', memberProvider: () => 'All Regions' },
                                { name: 'Region', caption: 'Region', memberProvider: (item) => item.region },
                            ],
                        },
                        {
                            caption: 'Regions', name: 'Regions',
                            levels: [{ name: 'Regions', caption: 'Regions', memberProvider: (item) => item.region }],
                        },
                    ],
                },
            ],
        },
    };
}

/**
 * The catalogs of the fake XMLA server (xmla/xmla.js): a small part of Microsoft's Adventure Works
 * sample, which the old XMLA pages recorded, trimmed to what the specs check. The catalog Adventure
 * Works DW Standard Edition has the cubes Adventure Works and Mined Customers (which is empty).
 *
 * Adventure Works has five dimensions. A hierarchy lists its levels from the (All) level down and its
 * members as a tree: the All member, then each member with its children, which are an object of
 * members with children or an array of names. Each measure group names its dimensions and lists its
 * measures; the first measure, Reseller Sales Amount, is the cube's default measure. There are no
 * KPIs (see `adventureWorksWithKpis`).
 */
export function adventureWorks() {
    return [{
        name: 'Adventure Works DW Standard Edition',
        cubes: [
            {
                name: 'Adventure Works',
                dimensions: [
                    {
                        name: 'Date', type: 1,
                        hierarchies: [
                            {
                                name: 'Calendar', levels: ['(All)', 'Calendar Year', 'Calendar Semester'],
                                members: { 'All Periods': { 'CY 2002': ['H1 CY 2002', 'H2 CY 2002'], 'CY 2003': ['H1 CY 2003', 'H2 CY 2003'] } },
                            },
                            {
                                name: 'Calendar Year', levels: ['(All)', 'Calendar Year'],
                                members: { 'All Periods': ['CY 2002', 'CY 2003'] },
                            },
                        ],
                    },
                    {
                        name: 'Geography', type: 3,
                        hierarchies: [{ name: 'City', levels: ['(All)', 'City'], members: { 'All Geographies': ['Paris', 'Seattle'] } }],
                    },
                    {
                        name: 'Product', type: 3,
                        hierarchies: [{
                            name: 'Product Categories', levels: ['(All)', 'Category', 'Subcategory'],
                            members: { 'All Products': { Accessories: ['Fenders', 'Helmets'], Bikes: ['Mountain Bikes', 'Road Bikes'], Clothing: ['Caps'] } },
                        }],
                    },
                    {
                        name: 'Promotion', type: 3,
                        hierarchies: [{
                            name: 'Promotion Category', levels: ['(All)', 'Promotion Category'],
                            members: { 'All Promotions': ['Customer', 'No Discount', 'Reseller'] },
                        }],
                    },
                    {
                        name: 'Sales Territory', type: 3,
                        hierarchies: [{
                            name: 'Sales Territory', levels: ['(All)', 'Group'],
                            members: { 'All Sales Territories': ['Europe', 'North America', 'Pacific'] },
                        }],
                    },
                ],
                measureGroups: [
                    {
                        name: 'Reseller Sales', dimensions: ['Date', 'Geography', 'Product', 'Promotion', 'Sales Territory'],
                        measures: ['Reseller Sales Amount', 'Discount Amount'],
                    },
                    {
                        name: 'Internet Sales', dimensions: ['Date', 'Product', 'Promotion', 'Sales Territory'],
                        measures: ['Internet Sales Amount', 'Internet Order Count', 'Internet Order Quantity'],
                    },
                    {
                        name: 'Internet Customers', dimensions: ['Date', 'Geography', 'Product'],
                        measures: ['Customer Count'],
                    },
                    {
                        name: 'Sales Targets', dimensions: ['Date', 'Sales Territory'],
                        measures: ['Sales Amount Quota'],
                    },
                ],
            },
            { name: 'Mined Customers', dimensions: [], measureGroups: [] },
        ],
    }];
}

/**
 * `adventureWorks()` with KPIs in the Adventure Works cube: five KPIs of Microsoft's sample, in their
 * display folders, and the measure group Sales Summary, whose measure Gross Profit Margin is the value
 * of the KPI Product Gross Profit Margin. A KPI names its value and goal measures (by default the
 * calculated measures `<name> Value` and `<name> Goal` a server makes for it, which are not measures
 * of the cube) and the graphics of its status and trend.
 */
export function adventureWorksWithKpis() {
    const catalogs = adventureWorks();
    const [cube] = catalogs[0].cubes;
    cube.measureGroups.push({ name: 'Sales Summary', dimensions: ['Date', 'Product', 'Sales Territory'], measures: ['Sales Amount', 'Gross Profit Margin'] });
    const margins = 'Financial Perspective\\Maintain Overall Margins';
    const revenue = 'Financial Perspective\\Grow Revenue';
    cube.kpis = [
        { name: 'Product Gross Profit Margin', measureGroup: 'Sales Summary', folder: margins, value: 'Gross Profit Margin', status: 'Cylinder', trend: 'Status Arrow - Ascending' },
        { name: 'Net Income', measureGroup: 'Sales Summary', folder: margins, status: 'Road Signs', trend: 'Status Arrow - Ascending' },
        { name: 'Channel Revenue', measureGroup: 'Reseller Sales', folder: revenue, value: 'Reseller Sales Amount', goal: 'Sales Amount Quota', status: 'Cylinder', trend: 'Standard Arrow' },
        { name: 'Internet Revenue', measureGroup: 'Internet Sales', folder: revenue, value: 'Internet Sales Amount', status: 'Cylinder', trend: 'Standard Arrow' },
        { name: 'Growth in Customer Base', measureGroup: 'Internet Sales', folder: 'Customer Perspective\\Expand Customer Base', status: 'Road Signs', trend: 'Standard Arrow' },
    ];
    return catalogs;
}
