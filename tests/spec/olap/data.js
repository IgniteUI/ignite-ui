// Flat data for the OLAP specs, from the old pages' metadata.js. Every export is a function that
// returns fresh objects: igOlapFlatDataSource writes into the options it is given (it replaces their
// `dataSource` with a $.ig.DataSource), so no two data sources share them.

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
