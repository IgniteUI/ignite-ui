// igDataChart series types: a chart of each series type the old page drew (category, vertical
// category, range category, financial and indicator, polar, radial, scatter and bubble series), with
// the axes that type needs, creates that series of the price data and draws it; and an igPieChart of
// budgets draws a slice for each.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { CHART_MODULES, chartBlockedByXplatformDefect, createChart, itemsOf, pathFigures, seriesOf, visualData } from './chart.js';

await loadIgnite({
    modules: [
        ...CHART_MODULES,
        'infragistics.datachart_verticalcategory',
        'infragistics.datachart_rangecategory',
        'infragistics.datachart_financial',
        'infragistics.datachart_extendedfinancial',
        'infragistics.datachart_polar',
        'infragistics.datachart_radial',
        'infragistics.datachart_scatter',
        'infragistics.piechart',
    ],
});

/** The first 20 days of the old page's prices. */
const prices = () => [
    { DateString: '1/2/2010', Open: 1000, High: 1029.25, Low: 968.75, Close: 983, Volume: 2007.5 },
    { DateString: '1/3/2010', Open: 983, High: 1004.75, Low: 949.75, Close: 977, Volume: 1995.75 },
    { DateString: '1/4/2010', Open: 977, High: 993.75, Low: 960.25, Close: 962, Volume: 1973.75 },
    { DateString: '1/5/2010', Open: 962, High: 988.5, Low: 940, Close: 964, Volume: 1976.75 },
    { DateString: '1/6/2010', Open: 964, High: 991.25, Low: 944, Close: 986, Volume: 1982.5 },
    { DateString: '1/7/2010', Open: 986, High: 1008.5, Low: 961.5, Close: 996, Volume: 2011.75 },
    { DateString: '1/8/2010', Open: 996, High: 1022.75, Low: 966.25, Close: 1014, Volume: 2021.25 },
    { DateString: '1/9/2010', Open: 1014, High: 1033.5, Low: 978.25, Close: 1016, Volume: 1991.5 },
    { DateString: '1/10/2010', Open: 1016, High: 1049, Low: 983.5, Close: 998, Volume: 2011 },
    { DateString: '1/11/2010', Open: 998, High: 1025.5, Low: 970.25, Close: 988, Volume: 1992.75 },
    { DateString: '1/12/2010', Open: 988, High: 1017.5, Low: 957, Close: 1008, Volume: 1984.5 },
    { DateString: '1/13/2010', Open: 1008, High: 1037, Low: 975.5, Close: 988, Volume: 1968.25 },
    { DateString: '1/14/2010', Open: 988, High: 1011.5, Low: 961.25, Close: 983, Volume: 1977.25 },
    { DateString: '1/15/2010', Open: 983, High: 1003.75, Low: 960.75, Close: 967, Volume: 1986.5 },
    { DateString: '1/16/2010', Open: 967, High: 1002.75, Low: 936.75, Close: 994, Volume: 1984.25 },
    { DateString: '1/17/2010', Open: 994, High: 1009.75, Low: 975, Close: 1006, Volume: 1983.25 },
    { DateString: '1/18/2010', Open: 1006, High: 1037, Low: 980.25, Close: 1018, Volume: 1980.25 },
    { DateString: '1/19/2010', Open: 1018, High: 1045, Low: 991, Close: 1016, Volume: 1957.75 },
    { DateString: '1/20/2010', Open: 1016, High: 1049.25, Low: 981.25, Close: 1029, Volume: 1952 },
    { DateString: '1/21/2010', Open: 1029, High: 1039, Low: 984.75, Close: 999, Volume: 1958.75 },
];

/** The old page's axes, without labels. */
const AXES = {
    categoryX: { name: 'categoryXAxis', type: 'categoryX', label: 'DateString', labelVisibility: 'collapsed' },
    numericY: { name: 'numericYAxis', type: 'numericY', labelVisibility: 'collapsed' },
    categoryY: { name: 'categoryYAxis', type: 'categoryY', label: 'DateString', labelVisibility: 'collapsed' },
    numericX: { name: 'numericXAxis', type: 'numericX', labelVisibility: 'collapsed' },
    categoryAngle: { name: 'categoryAngleAxis', type: 'categoryAngle', label: 'DateString', labelVisibility: 'collapsed' },
    numericRadius: { name: 'numericRadiusAxis', type: 'numericRadius', labelVisibility: 'collapsed' },
    numericAngle: { name: 'numericAngleAxis', type: 'numericAngle', labelVisibility: 'collapsed' },
};

/** The old page's kinds of series: the axes each needs and the options of its series. */
const KINDS = {
    category: { axes: [AXES.categoryX, AXES.numericY], series: { xAxis: 'categoryXAxis', yAxis: 'numericYAxis', valueMemberPath: 'Volume' } },
    bar: { axes: [AXES.categoryY, AXES.numericX], series: { xAxis: 'numericXAxis', yAxis: 'categoryYAxis', valueMemberPath: 'Volume' } },
    range: { axes: [AXES.categoryX, AXES.numericY], series: { xAxis: 'categoryXAxis', yAxis: 'numericYAxis', lowMemberPath: 'Low', highMemberPath: 'High' } },
    financial: {
        axes: [AXES.categoryX, AXES.numericY],
        series: {
            xAxis: 'categoryXAxis', yAxis: 'numericYAxis', lowMemberPath: 'Low', highMemberPath: 'High', closeMemberPath: 'Close', openMemberPath: 'Open', volumeMemberPath: 'Volume',
        },
    },
    polar: {
        axes: [AXES.numericAngle, AXES.numericRadius],
        series: { angleAxis: 'numericAngleAxis', radiusAxis: 'numericRadiusAxis', angleMemberPath: 'Low', radiusMemberPath: 'High' },
    },
    radial: { axes: [AXES.categoryAngle, AXES.numericRadius], series: { angleAxis: 'categoryAngleAxis', valueAxis: 'numericRadiusAxis', valueMemberPath: 'Volume' } },
    scatter: { axes: [AXES.numericX, AXES.numericY], series: { xAxis: 'numericXAxis', yAxis: 'numericYAxis', xMemberPath: 'Volume', yMemberPath: 'Open' } },
    bubble: {
        axes: [AXES.numericX, AXES.numericY],
        series: { xAxis: 'numericXAxis', yAxis: 'numericYAxis', xMemberPath: 'Volume', yMemberPath: 'Open', fillMemberPath: 'High', labelMemberPath: 'DateString' },
    },
};

/**
 * The series types of the old page: the kind of each, the series the chart creates for it, and what
 * it draws for the 20 days: a marker for each (`markers`), a rectangle for each (`columns`), a shape
 * for each (`shapes`, the columns and slices of the radial series), or lines and areas (`lines`).
 */
const TYPES = [
    ['area', 'category', 'AreaSeries', 'markers'],
    ['bar', 'bar', 'BarSeries', 'columns'],
    ['column', 'category', 'ColumnSeries', 'columns'],
    ['line', 'category', 'LineSeries', 'markers'],
    ['rangeArea', 'range', 'RangeAreaSeries', 'lines'],
    ['rangeColumn', 'range', 'RangeColumnSeries', 'columns'],
    ['splineArea', 'category', 'SplineAreaSeries', 'markers'],
    ['spline', 'category', 'SplineSeries', 'markers'],
    ['stepArea', 'category', 'StepAreaSeries', 'lines'],
    ['stepLine', 'category', 'StepLineSeries', 'lines'],
    ['waterfall', 'category', 'WaterfallSeries', 'columns'],
    ['financial', 'financial', 'FinancialPriceSeries', 'lines'],
    ['polarArea', 'polar', 'PolarAreaSeries', 'markers'],
    ['polarLine', 'polar', 'PolarLineSeries', 'markers'],
    ['polarScatter', 'polar', 'PolarScatterSeries', 'markers'],
    ['radialColumn', 'radial', 'RadialColumnSeries', 'shapes'],
    ['radialLine', 'radial', 'RadialLineSeries', 'lines'],
    ['radialPie', 'radial', 'RadialPieSeries', 'shapes'],
    ['scatter', 'scatter', 'ScatterSeries', 'markers'],
    ['bubble', 'bubble', 'BubbleSeries', 'markers'],
    ['typicalPriceIndicator', 'financial', 'TypicalPriceIndicator', 'lines'],
    ['absoluteVolumeOscillatorIndicator', 'financial', 'AbsoluteVolumeOscillatorIndicator', 'lines'],
    ['averageTrueRangeIndicator', 'financial', 'AverageTrueRangeIndicator', 'lines'],
    ['accumulationDistributionIndicator', 'financial', 'AccumulationDistributionIndicator', 'lines'],
    ['averageDirectionalIndexIndicator', 'financial', 'AverageDirectionalIndexIndicator', 'lines'],
    ['bollingerBandWidthIndicator', 'financial', 'BollingerBandWidthIndicator', 'lines'],
    ['chaikinOscillatorIndicator', 'financial', 'ChaikinOscillatorIndicator', 'lines'],
    ['chaikinVolatilityIndicator', 'financial', 'ChaikinVolatilityIndicator', 'lines'],
    ['commodityChannelIndexIndicator', 'financial', 'CommodityChannelIndexIndicator', 'lines'],
    ['detrendedPriceOscillatorIndicator', 'financial', 'DetrendedPriceOscillatorIndicator', 'lines'],
    ['easeOfMovementIndicator', 'financial', 'EaseOfMovementIndicator', 'lines'],
    ['fastStochasticOscillatorIndicator', 'financial', 'FastStochasticOscillatorIndicator', 'lines'],
    ['forceIndexIndicator', 'financial', 'ForceIndexIndicator', 'lines'],
    ['fullStochasticOscillatorIndicator', 'financial', 'FullStochasticOscillatorIndicator', 'lines'],
    ['marketFacilitationIndexIndicator', 'financial', 'MarketFacilitationIndexIndicator', 'lines'],
];

/** The rectangles of a series' visual data that have a size. */
const rectangles = (shapes) => shapes.filter((shape) => shape.type() === 'Rectangle' && (shape.width() > 0 || shape.height() > 0));

/** The paths of a series' visual data with a figure of at least two points. */
const drawnPaths = (shapes) => shapes.filter((shape) => shape.type() !== 'Rectangle' && pathFigures(shape).some((points) => points.length > 1));

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart series types', () => {
    for (const [type, kind, className, draws] of TYPES) {
        it(`creates a series of type ${type} of the prices and draws it`, async () => {
            const items = prices();
            const $chart = await createChart({
                width: '300px',
                height: '300px',
                dataSource: items,
                axes: KINDS[kind].axes,
                series: [{ name: 'series1', type, ...KINDS[kind].series }],
                horizontalZoomable: true,
                verticalZoomable: true,
            });

            const series = seriesOf($chart, 'series1');
            expect(series.$type.name).toBe(className);
            expect(series.fastItemsSource().count()).toBe(items.length);
            const data = visualData($chart);
            expect(data.series().count()).toBe(1);
            const seriesData = data.series().item(0);
            const shapes = itemsOf(seriesData.shapes());
            if (draws === 'markers') {
                expect(seriesData.markerShapes().count(), 'markers').toBe(items.length);
            } else if (draws === 'columns') {
                expect(rectangles(shapes), 'columns').toHaveLength(items.length);
            } else if (draws === 'shapes') {
                expect(drawnPaths(shapes), 'shapes').toHaveLength(items.length);
            } else {
                expect(drawnPaths(shapes).length, 'lines and areas').toBeGreaterThan(0);
            }
        });
    }

    // igPieChart is created through the same `_createWidget` of `infragistics.dvcommonwidget.js` and
    // throws the same error on jQuery 4, so it skips with the rest.
    it('draws a pie chart with a slice for each budget, as large as its share', async () => {
        const budgets = [{ Budget: 40, Label: 'Sales' }, { Budget: 60, Label: 'IT' }, { Budget: 40, Label: 'Marketing' }, { Budget: 60, Label: 'Development' }, { Budget: 20, Label: 'Support' }];
        const $pie = mount('igPieChart', { width: 300, height: 300, dataSource: budgets, valueMemberPath: 'Budget', labelMemberPath: 'Label' });
        const slices = () => itemsOf($pie.igPieChart('exportVisualData').slices());

        // The pie chart draws on a timer and has no event for it.
        await expect.poll(() => slices().length, { timeout: 5000 }).toBe(budgets.length);
        expect(slices().map((slice) => slice.label())).toEqual(budgets.map(({ Label }) => Label));
        const total = budgets.reduce((sum, { Budget }) => sum + Budget, 0);
        slices().forEach((slice, index) => {
            expect(slice.endAngle() - slice.startAngle(), `angle of ${slice.label()}`).toBeCloseTo(360 * budgets[index].Budget / total, 3);
        });
    });
});
