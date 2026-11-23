// $.ig.FlatDataProvider: the metadata igOlapFlatDataSource discovers from its `metadata` option, the
// cube, its measures, dimensions, hierarchies and levels, and the captions they get when the option
// leaves them out. Next to the configured ones, every cube has a Measures dimension with one
// hierarchy and one level.
import { describe, expect, it } from 'vitest';
import { people, testCube } from '../data.js';
import { items, loadFlatDataSource, settle, uniqueNames } from '../olap.js';

const $ = await loadFlatDataSource();

/**
 * The provider for `metadata`, built the way igOlapFlatDataSource builds its own: from the items
 * and metadata it resolves from its options, here the two people in a $.ig.DataSource.
 */
function flatDataProvider(metadata) {
    const dataSource = new $.ig.OlapFlatDataSource({ dataSource: new $.ig.DataSource({ dataSource: people() }), metadata });
    const options = dataSource.dataSource().sourceOptions();
    return new $.ig.FlatDataProvider(options.itemsSource(), options.dataSourceMetadata());
}

/** What the provider discovers: `what` is Cubes, Measures, Dimensions, Hierarchies or Levels. */
async function discover(provider, what) {
    return items(await settle(provider[`discover${what}Async`]().promise()));
}

/** The unique name, name and caption of an element of the metadata. */
const named = (element) => [element.uniqueName(), element.name(), element.caption()];

/** The test cube without the captions of its measures, dimensions or hierarchies (`kind`). */
function withoutCaptions(kind) {
    const metadata = testCube();
    const { cube } = metadata;
    const elements = {
        measures: cube.measuresDimension.measures,
        dimensions: cube.dimensions,
        hierarchies: cube.dimensions.flatMap((dimension) => dimension.hierarchies),
    }[kind];
    for (const element of elements) {
        delete element.caption;
    }
    return metadata;
}

describe('$.ig.FlatDataProvider: the metadata of igOlapFlatDataSource', () => {
    it('discovers the cube, measures, dimensions, hierarchies and levels the metadata configures', async () => {
        const provider = flatDataProvider(testCube());

        expect((await discover(provider, 'Cubes')).map(named)).toEqual([['CubeName', 'CubeName', 'CubeCaption']]);
        expect((await discover(provider, 'Measures')).map(named)).toEqual([
            ['[Measures].[Name1]', 'Name1', 'Caption1'],
            ['[Measures].[Name2]', 'Name2', 'Caption2'],
            ['[Measures].[Name3]', 'Name3', 'Caption3'],
        ]);

        const dimensions = await discover(provider, 'Dimensions');
        expect(uniqueNames(dimensions)).toEqual(['[Measures]', '[DName1]', '[DName2]']);
        expect(dimensions.slice(1).map(named)).toEqual([['[DName1]', 'DName1', 'Caption1'], ['[DName2]', 'DName2', 'Caption2']]);

        const hierarchies = await discover(provider, 'Hierarchies');
        expect(uniqueNames(hierarchies)).toEqual(['[Measures]', '[DName1].[HName1]', '[DName1].[HName2]', '[DName2].[HName2]']);
        expect(hierarchies.slice(1).map((hierarchy) => [...named(hierarchy), hierarchy.dimensionUniqueName()])).toEqual([
            ['[DName1].[HName1]', 'HName1', 'Caption1', '[DName1]'],
            ['[DName1].[HName2]', 'HName2', 'Caption2', '[DName1]'],
            ['[DName2].[HName2]', 'HName2', 'Caption3', '[DName2]'],
        ]);

        const levels = await discover(provider, 'Levels');
        expect(uniqueNames(levels)).toEqual([
            '[Measures].[MeasuresLevel]',
            '[DName1].[HName1].[LName1]', '[DName1].[HName1].[LName2]',
            '[DName1].[HName2].[LName1]', '[DName1].[HName2].[LName2]',
            '[DName2].[HName2].[LName1]', '[DName2].[HName2].[LName2]',
        ]);
        expect([...named(levels[1]), levels[1].dimensionUniqueName(), levels[1].hierarchyUniqueName()])
            .toEqual(['[DName1].[HName1].[LName1]', 'LName1', 'Caption1', '[DName1]', '[DName1].[HName1]']);
    });

    it('discovers only the Measures dimension, hierarchy and level of a cube without measures and dimensions', async () => {
        const provider = flatDataProvider({ cube: { name: 'CubeName', caption: 'CubeCaption' } });

        expect((await discover(provider, 'Cubes')).map(named)).toEqual([['CubeName', 'CubeName', 'CubeCaption']]);
        expect(await discover(provider, 'Measures')).toEqual([]);
        expect(uniqueNames(await discover(provider, 'Dimensions'))).toEqual(['[Measures]']);
        expect(uniqueNames(await discover(provider, 'Hierarchies'))).toEqual(['[Measures]']);
        expect(uniqueNames(await discover(provider, 'Levels'))).toEqual(['[Measures].[MeasuresLevel]']);
    });

    it('captions the cube with its name when the metadata gives it no caption', async () => {
        const provider = flatDataProvider({ cube: { name: 'CubeName' } });

        expect((await discover(provider, 'Cubes')).map(named)).toEqual([['CubeName', 'CubeName', 'CubeName']]);
    });

    it.each([
        {
            kind: 'measures', what: 'Measures', skip: 0,
            expected: [['[Measures].[Name1]', 'Name1', 'Name1'], ['[Measures].[Name2]', 'Name2', 'Name2'], ['[Measures].[Name3]', 'Name3', 'Name3']],
        },
        {
            kind: 'dimensions', what: 'Dimensions', skip: 1,
            expected: [['[DName1]', 'DName1', 'DName1'], ['[DName2]', 'DName2', 'DName2']],
        },
        {
            kind: 'hierarchies', what: 'Hierarchies', skip: 1,
            expected: [['[DName1].[HName1]', 'HName1', 'HName1'], ['[DName1].[HName2]', 'HName2', 'HName2'], ['[DName2].[HName2]', 'HName2', 'HName2']],
        },
    ])('captions the $kind with their names when the metadata gives them no caption', async ({ kind, what, skip, expected }) => {
        const provider = flatDataProvider(withoutCaptions(kind));

        // `skip` leaves out the Measures dimension and its hierarchy, which come first.
        expect((await discover(provider, what)).slice(skip).map(named)).toEqual(expected);
    });
});
