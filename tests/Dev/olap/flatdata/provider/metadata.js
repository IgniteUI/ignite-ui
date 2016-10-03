var testMetadata = testMetadata || {};
testMetadata.dataItems = [{
            name: "name1",
            age: 30
        }, {
            name: "name2",
            age: 33
        }];

testMetadata.cube = testMetadata.cube || {};
testMetadata.cubeName = "CubeName";
testMetadata.cubeCaption = "CubeCaption";

testMetadata.caption1 = "Caption1";
testMetadata.caption2 = "Caption2";
testMetadata.caption3 = "Caption3";

testMetadata.name1 = "Name1";
testMetadata.name2 = "Name2";
testMetadata.name3 = "Name3";

testMetadata.dimensionName1 = "DName1";
testMetadata.dimensionName2 = "DName2";
testMetadata.dimensionName3 = "DName3";

testMetadata.hierarchyName1 = "HName1";
testMetadata.hierarchyName2 = "HName2";
testMetadata.hierarchyName3 = "HName3";

testMetadata.levelName1 = "LName1";
testMetadata.levelName2 = "LName2";

testMetadata.displayFolder1 = "Folder1";
testMetadata.displayFolder2 = "Folder2";
testMetadata.displayFolder11 = "Folder1\\Folder1";
testMetadata.displayFolder12 = "Folder1\\Folder2";
testMetadata.displayFolder22 = "Folder2\\Folder2";
testMetadata.displayFolder33 = "Folder3\\Folder3";

testMetadata.aggregator1 = function (items, cellMetadata) { };
testMetadata.aggregator2 = function (items, cellMetadata) { };
testMetadata.aggregator3 = function (items, cellMetadata) { };

testMetadata.levelKey0 = "level0";
testMetadata.levelKey1 = "level1";
testMetadata.levelKey2 = "level2";

testMetadata.memberProviderAllItems = function (item) { return "All Names"; }
testMetadata.memberProviderItemName = function (item) { return item.name; }

testMetadata.cube.full = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        measuresDimension: {
            measures: [
            { caption: testMetadata.caption1, name: testMetadata.name1, aggregator: testMetadata.aggregator1, displayFolder: testMetadata.displayFolder11 },
            { caption: testMetadata.caption2, name: testMetadata.name2, aggregator: testMetadata.aggregator2, displayFolder: testMetadata.displayFolder22 },
            { caption: testMetadata.caption3, name: testMetadata.name3, aggregator: testMetadata.aggregator3, displayFolder: testMetadata.displayFolder33}]
        },

        dimensions: [
        { caption: testMetadata.caption1, name: testMetadata.dimensionName1,
            hierarchies: [
            { caption: testMetadata.caption1, name: testMetadata.hierarchyName1,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder11
            },
            { caption: testMetadata.caption2, name: testMetadata.hierarchyName2,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder22
            }]
        },
        { caption: testMetadata.caption2, name: testMetadata.dimensionName2,
            hierarchies: [
            { caption: testMetadata.caption3, name: testMetadata.hierarchyName2,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder33
            }]
        }]
    }
};

testMetadata.cube.base = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption
    }
};

testMetadata.cube.cubeNameOnly = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName
    }
};

// not applicable for data provider tests
testMetadata.cube.empty = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
    }
};

testMetadata.cube.measures = testMetadata.cube.measures || {};
testMetadata.cube.measures.noCaption = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        measuresDimension: {
            measures: [
                        { name: testMetadata.name1, aggregator: testMetadata.aggregator1, displayFolder: testMetadata.displayFolder11 },
                        { name: testMetadata.name2, aggregator: testMetadata.aggregator2, displayFolder: testMetadata.displayFolder22 },
                        { name: testMetadata.name3, aggregator: testMetadata.aggregator3, displayFolder: testMetadata.displayFolder33}]
        }
    }
};

testMetadata.cube.measures.noName = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        measuresDimension: {
            measures: [
                        { caption: testMetadata.caption1, aggregator: testMetadata.aggregator1, displayFolder: testMetadata.displayFolder11 },
                        { caption: testMetadata.caption2, aggregator: testMetadata.aggregator2, displayFolder: testMetadata.displayFolder22 },
                        { caption: testMetadata.caption3, aggregator: testMetadata.aggregator3, displayFolder: testMetadata.displayFolder33}]
        }
    }
};

testMetadata.cube.measures.noNameAndCaption = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        measuresDimension: {
            measures: [
                        { aggregator: testMetadata.aggregator1, displayFolder: testMetadata.displayFolder11 },
                        { aggregator: testMetadata.aggregator2, displayFolder: testMetadata.displayFolder22 },
                        { aggregator: testMetadata.aggregator3, displayFolder: testMetadata.displayFolder33}]
        }
    }
};

testMetadata.cube.dimensions = testMetadata.cube.dimensions || {};
testMetadata.cube.dimensions.full = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        dimensions: [
                        { caption: testMetadata.caption1, name: testMetadata.dimensionName1 },
                        { caption: testMetadata.caption2, name: testMetadata.dimensionName2}]
    }
};

testMetadata.cube.dimensions.noName = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        dimensions: [
                        { caption: testMetadata.caption1 },
                        { caption: testMetadata.caption2 }]
    }
};

testMetadata.cube.dimensions.noCaption = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        dimensions: [
                        { name: testMetadata.dimensionName1 },
                        { name: testMetadata.dimensionName2}]
    }
};

testMetadata.cube.dimensions.noNameNoCaption = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        dimensions: [
                        { name: testMetadata.dimensionName1 },
                        { name: testMetadata.dimensionName2}]
    }
};

testMetadata.cube.hierarchies = testMetadata.cube.hierarchies || {};

// an exception should be thrown when an hierarchy name is missing
testMetadata.cube.hierarchies.noName = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        dimensions: [
        { caption: testMetadata.caption1, name: testMetadata.dimensionName1,
            hierarchies: [
            { caption: testMetadata.caption1,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder11
            },
            { caption: testMetadata.caption2,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder22
            }]
        },
        { caption: testMetadata.caption2, name: testMetadata.dimensionName2,
            hierarchies: [
            { caption: testMetadata.caption3,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder33
            }]
        }]
    }
};

testMetadata.cube.hierarchies.noCaption = {
    // for all items if there are no square brackets applied for the unique name the brackets will be added internally                    
    cube: {
        name: testMetadata.cubeName,
        caption: testMetadata.cubeCaption,

        dimensions: [
        { caption: testMetadata.caption1, name: testMetadata.dimensionName1,
            hierarchies: [
            { name: testMetadata.hierarchyName1,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder11
            },
            { name: testMetadata.hierarchyName2,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder22
            }]
        },
        { caption: testMetadata.caption2, name: testMetadata.dimensionName2,
            hierarchies: [
            { name: testMetadata.hierarchyName2,
                levels: [
                { name: testMetadata.levelName1, caption: testMetadata.caption1, memberProvider: testMetadata.memberProviderAllItems },
                { name: testMetadata.levelName2, caption: testMetadata.caption2, memberProvider: testMetadata.memberProviderItemName}],
                displayFolder: testMetadata.displayFolder33
            }]
        }]
    }
};