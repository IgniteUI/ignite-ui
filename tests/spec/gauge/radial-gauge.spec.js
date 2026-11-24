// igRadialGauge: a gauge on a canvas of its size fires formatLabel and alignLabel for each label it
// draws, and draws what its options describe: its backing (fitted or circular), its scale, a needle
// of each shape, its labels, its tick marks and its ranges, which can be added, removed and changed.
// As on the old page, every check runs with a fitted and with a circular backing.
import { describe, expect, it } from 'vitest';
import {
    CENTER, HEIGHT, RADIUS, WIDTH, createGauge, distinctPoints, expectPointsAmong, expectSamePoints, loadRadialGauge, pathPoints, pointAt,
    rgb, setOptions, visualData,
} from './gauge.js';
import { itemsOf } from '../chart/chart.js';

await loadRadialGauge();

const BACKING_SHAPES = ['fitted', 'circular'];

/** Colors by name, as the visual data has them. */
const COLORS = {
    blanchedAlmond: { r: 255, g: 235, b: 205 },
    purple: { r: 128, g: 0, b: 128 },
    lightblue: { r: 173, g: 216, b: 230 },
    darkblue: { r: 0, g: 0, b: 139 },
    red: { r: 255, g: 0, b: 0 },
    blue: { r: 0, g: 0, b: 255 },
    black: { r: 0, g: 0, b: 0 },
    pink: { r: 255, g: 192, b: 203 },
    yellow: { r: 255, g: 255, b: 0 },
    lightgreen: { r: 144, g: 238, b: 144 },
    maroon: { r: 128, g: 0, b: 0 },
    orange: { r: 255, g: 165, b: 0 },
    green: { r: 0, g: 128, b: 0 },
};

/** The old page's scale after its scale test: from 140° clockwise to 30°, between 0.59 and 0.82 of the radius. */
const SCALE = { scaleBrush: 'lightblue', scaleStartAngle: 140, scaleEndAngle: 30, scaleStartExtent: 0.59, scaleEndExtent: 0.82, scaleOversweep: 0 };

/** The angle in degrees of `value` on the scale of SCALE: 0 to 10 over the 250° from 140° to 30°. */
const angleOf = (value) => 140 + (value * 25);

/**
 * Expects the gauge to have `ranges` and to draw them, in this order, each with its brush, outline
 * and stroke thickness, from its start value to its end value and from its inner to its outer
 * extents: a figure with a corner at each.
 */
function expectRanges($gauge, ranges, when) {
    expect($gauge.igRadialGauge('getRangeNames').split('\n').filter(Boolean), `range names ${when}`).toEqual(ranges.map(({ name }) => name));
    const drawn = itemsOf(visualData($gauge).ranges()).map((range) => range._rangePath);
    expect(drawn.length, `ranges drawn ${when}`).toBe(ranges.length);
    drawn.forEach((path, index) => {
        const range = ranges[index];
        const what = `${range.name} ${when}`;
        expect(rgb(path.appearance().fill()), `brush of ${what}`).toEqual(COLORS[range.brush]);
        expect(rgb(path.appearance().stroke()), `outline of ${what}`).toEqual(COLORS[range.outline]);
        expect(path.appearance().strokeThickness(), `stroke thickness of ${what}`).toBe(range.strokeThickness);
        expectPointsAmong(pathPoints(path), [
            pointAt(angleOf(range.startValue), range.innerStartExtent),
            pointAt(angleOf(range.startValue), range.outerStartExtent),
            pointAt(angleOf(range.endValue), range.outerEndExtent),
            pointAt(angleOf(range.endValue), range.innerEndExtent),
        ], what);
    });
}

describe('igRadialGauge', () => {
    it('draws on a canvas of its size', () => {
        const $gauge = createGauge();

        const $canvas = $gauge.children('canvas');
        expect($canvas.length, 'canvases').toBe(1);
        expect([$canvas.width(), $canvas.height()], 'canvas size').toEqual([WIDTH, HEIGHT]);
    });

    it('fires formatLabel and alignLabel for each label it draws', () => {
        const formatted = [];
        const aligned = [];
        const $gauge = createGauge({
            formatLabel: (event, ui) => formatted.push(ui.value),
            alignLabel: (event, ui) => aligned.push(ui.value),
        });

        const labels = itemsOf(visualData($gauge).scaleLabels()).map((label) => Number(label.labelValue()));
        expect(labels, 'labels').toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        expect([...new Set(formatted)].sort((a, b) => a - b), 'values of formatLabel').toEqual(labels);
        expect(formatted.length, 'formatLabel').toBe(labels.length);
        expect([...new Set(aligned)].sort((a, b) => a - b), 'values of alignLabel').toEqual(labels);
        expect(aligned.length, 'alignLabel').toBe(labels.length);
    });

    for (const backingShape of BACKING_SHAPES) {
        describe(`with a ${backingShape} backing`, () => {
            /** A gauge with the old page's options, given a backing of this shape through `option`. */
            const gauge = (options) => {
                const $gauge = createGauge(options);
                setOptions($gauge, { backingShape });
                expect($gauge.igRadialGauge('option', 'backingShape'), 'backingShape').toBe(backingShape);
                return $gauge;
            };

            it('draws its backing with its brush, outline, stroke thickness and extent', () => {
                const $gauge = gauge();

                setOptions($gauge, {
                    backingBrush: 'BlanchedAlmond', backingOutline: 'purple', backingStrokeThickness: 2, backingOuterExtent: 0.9,
                    backingOversweep: 4, backingCornerRadius: 10, backingInnerExtent: 0.2,
                });

                const backing = visualData($gauge).backingPath();
                expect(rgb(backing.appearance().fill()), 'backing brush').toEqual(COLORS.blanchedAlmond);
                expect(rgb(backing.appearance().stroke()), 'backing outline').toEqual(COLORS.purple);
                expect(backing.appearance().strokeThickness(), 'backing stroke thickness').toBe(2);
                const points = pathPoints(backing);
                if (backingShape === 'circular') {
                    // A circle as wide as the outer extent: two arcs, from the right to the left and back.
                    expectSamePoints(distinctPoints(points), [pointAt(0, 0.9), pointAt(180, 0.9)], 'circular backing');
                    expect(points.length, 'points of the circular backing').toBe(3);
                } else {
                    // Around the scale, with rounded corners: a figure of 7 points.
                    expect(points.length, 'points of the fitted backing').toBe(7);
                }
            });

            for (const scaleSweepDirection of ['counterclockwise', 'clockwise']) {
                it(`draws its scale ${scaleSweepDirection} between its start and end angles and extents, with its brush`, () => {
                    const $gauge = gauge();

                    setOptions($gauge, SCALE);
                    setOptions($gauge, { scaleSweepDirection });

                    expect($gauge.igRadialGauge('option', 'scaleSweepDirection'), 'scaleSweepDirection').toBe(scaleSweepDirection);
                    const scale = visualData($gauge).scalePath();
                    expect(rgb(scale.appearance().fill()), 'scale brush').toEqual(COLORS.lightblue);
                    // The two ends of the scale, each from the start extent to the end extent, joined by
                    // arcs; the figure ends where it starts.
                    const points = pathPoints(scale);
                    expect(points.length, 'points of the scale').toBe(5);
                    expectSamePoints(distinctPoints(points), [
                        pointAt(140, 0.59), pointAt(140, 0.82), pointAt(30, 0.82), pointAt(30, 0.59),
                    ], 'scale');
                });
            }

            /** The needle options of the old page, the same for every shape but the ones each sets. */
            const needle = (needleShape, options) => ({
                needleShape, needleBrush: 'lightgreen', needleOutline: 'blue', needleStartExtent: 0, needleEndExtent: 0.8,
                needleStartWidthRatio: 0.01, needleEndWidthRatio: 0.01, needleBaseFeatureWidthRatio: 0, needleBaseFeatureExtent: 0,
                needlePointFeatureWidthRatio: 0, needlePointFeatureExtent: 0, needleStrokeThickness: 0.8, needlePivotWidthRatio: 0,
                needlePivotInnerWidthRatio: 0, needlePivotBrush: 'red', needlePivotOutline: 'green', needlePivotStrokeThickness: 1, value: 0,
                ...options,
            });
            const bulb = { needleStartExtent: -0.4, needleBaseFeatureWidthRatio: 0.05, needleBaseFeatureExtent: -0.2 };
            const halfWidth = (ratio) => (ratio * RADIUS) / 2;
            const at = (extent, offset) => ({ x: CENTER.x + (extent * RADIUS), y: CENTER.y + offset });

            // With the scale from 0° to 180° and the value 0, the needle points right from the centre.
            const NEEDLES = [
                ['rectangle', {}, [at(0, halfWidth(0.01)), at(0.8, halfWidth(0.01)), at(0.8, -halfWidth(0.01)), at(0, -halfWidth(0.01))]],
                ['triangle', {}, [at(0, halfWidth(0.01)), at(0.8, 0), at(0, -halfWidth(0.01))]],
                ['needle', { needlePointFeatureWidthRatio: 0.005, needlePointFeatureExtent: 0.6 }, [
                    at(0, halfWidth(0.01)), at(0.6, halfWidth(0.005)), at(0.8, 0), at(0.6, -halfWidth(0.005)), at(0, -halfWidth(0.01)),
                ]],
                ['trapezoid', { needleEndWidthRatio: 0.005 }, [at(0, halfWidth(0.01)), at(0.8, halfWidth(0.005)), at(0.8, -halfWidth(0.005)), at(0, -halfWidth(0.01))]],
                ['rectangleWithBulb', bulb, 4],
                ['triangleWithBulb', bulb, 3],
                ['needleWithBulb', { ...bulb, needlePointFeatureWidthRatio: 0.005, needlePointFeatureExtent: 0.6 }, 4],
                ['trapezoidWithBulb', { ...bulb, needleEndWidthRatio: 0.005 }, 4],
            ];

            for (const [needleShape, options, expected] of NEEDLES) {
                it(`draws a needle of the shape ${needleShape}`, () => {
                    const $gauge = gauge();

                    setOptions($gauge, needle(needleShape, options));
                    setOptions($gauge, { scaleStartAngle: 0, scaleEndAngle: 180 });

                    expect($gauge.igRadialGauge('option', 'needleShape'), 'needleShape').toBe(needleShape);
                    const points = distinctPoints(pathPoints(visualData($gauge).needlePath()));
                    if (Array.isArray(expected)) {
                        expectSamePoints(points, expected, `needle ${needleShape}`);
                    } else {
                        // A bulb is a curve of several points around the base, which reaches back
                        // from the centre to the start extent; the needle reaches to the end extent.
                        expect(points.length, `points of the needle ${needleShape}`).toBeGreaterThan(expected);
                        const xs = points.map(({ x }) => x);
                        expect(Math.min(...xs), 'start of the needle').toBeCloseTo(CENTER.x - (0.4 * RADIUS), 2);
                        expect(Math.max(...xs), 'end of the needle').toBeCloseTo(CENTER.x + (0.8 * RADIUS), 2);
                    }
                });
            }

            it('draws a label every labelInterval at its labelExtent, in its font brush, and fires formatLabel and alignLabel for each', () => {
                const $gauge = gauge();
                setOptions($gauge, SCALE);
                const formatted = [];
                const aligned = [];
                $gauge.on('igradialgaugeformatlabel', (event, ui) => formatted.push(ui.value));
                $gauge.on('igradialgaugealignlabel', (event, ui) => aligned.push(ui.value));

                setOptions($gauge, { labelExtent: 0.85, labelInterval: 2, fontBrush: 'darkblue', font: 'Verdana' });

                const labels = itemsOf(visualData($gauge).scaleLabels());
                const values = labels.map((label) => Number(label.labelValue()));
                expect(values, 'labels').toEqual([0, 2, 4, 6, 8, 10]);
                expect([...formatted].sort((a, b) => a - b), 'formatLabel').toEqual(values);
                expect([...aligned].sort((a, b) => a - b), 'alignLabel').toEqual(values);
                for (const label of labels) {
                    const value = Number(label.labelValue());
                    const middle = {
                        x: label.labelPosition().x() + (label.labelSize().width() / 2),
                        y: label.labelPosition().y() + (label.labelSize().height() / 2),
                    };
                    expectSamePoints([middle], [pointAt(angleOf(value), 0.85)], `middle of the label ${value}`);
                    expect(rgb(label.appearance().labelBrush()), `brush of the label ${value}`).toEqual(COLORS.darkblue);
                }
            });

            it('draws a tick mark at each value and minorTickCount between them, with their brushes, thicknesses and extents', () => {
                const $gauge = gauge();
                setOptions($gauge, SCALE);

                setOptions($gauge, {
                    tickBrush: 'red', tickStrokeThickness: 1, tickStartExtent: 0.6, tickEndExtent: 0.75,
                    minorTickBrush: 'blue', minorTickStrokeThickness: 0.6, minorTickStartExtent: 0.62, minorTickEndExtent: 0.68, minorTickCount: 4,
                });

                // Each of the 10 steps of the scale has a major tick mark and 4 minor ones, and the end a major one.
                const ticks = itemsOf(visualData($gauge).scaleTickmarks()).map((tick) => tick._tickPath);
                expect(ticks.length, 'tick marks').toBe(51);
                const expected = Array.from({ length: 51 }, (_, index) => {
                    const major = index % 5 === 0;
                    const angle = angleOf(index / 5);
                    return major ?
                        { start: pointAt(angle, 0.6), end: pointAt(angle, 0.75), brush: COLORS.red, thickness: 1 } :
                        { start: pointAt(angle, 0.62), end: pointAt(angle, 0.68), brush: COLORS.blue, thickness: 0.6 };
                });
                const actual = ticks.map((tick) => {
                    const points = pathPoints(tick);
                    return { start: points[0], end: points.at(-1), brush: rgb(tick.appearance().stroke()), thickness: tick.appearance().strokeThickness() };
                });
                // The tick marks in the order of their angle.
                const angle = ({ start }) => (Math.atan2(start.y - CENTER.y, start.x - CENTER.x) * 180 / Math.PI + 360 - 140) % 360;
                actual.sort((a, b) => angle(a) - angle(b));
                actual.forEach((tick, index) => {
                    expect(tick.brush, `brush of tick mark ${index}`).toEqual(expected[index].brush);
                    expect(tick.thickness, `thickness of tick mark ${index}`).toBe(expected[index].thickness);
                    expectSamePoints([tick.start, tick.end], [expected[index].start, expected[index].end], `tick mark ${index}`);
                });
            });

            it('draws its ranges, and draws them again when one is added, removed and changed', () => {
                const $gauge = gauge();
                setOptions($gauge, SCALE);
                // The old page's ranges, with other values and brushes for each backing shape.
                const brushes = backingShape === 'fitted' ? ['pink', 'yellow', 'lightgreen'] : ['maroon', 'yellow', 'purple'];
                const ends = backingShape === 'fitted' ? [1, 3, 6, 10] : [2, 3, 8, 10];
                const ranges = [0, 1, 2].map((index) => ({
                    name: `range${index + 1}`, startValue: ends[index], endValue: ends[index + 1],
                    outerStartExtent: 0.64 + (index * 0.04), outerEndExtent: 0.68 + (index * 0.04), innerStartExtent: 0.6, innerEndExtent: 0.6,
                    strokeThickness: index === 0 ? 0.8 : 0, outline: 'black', brush: brushes[index],
                }));
                const range4 = {
                    name: 'range4', startValue: 9, endValue: 10, outerStartExtent: 0.76, outerEndExtent: 0.8, innerStartExtent: 0.6,
                    innerEndExtent: 0.6, strokeThickness: 0, outline: 'black', brush: 'orange',
                };

                setOptions($gauge, { ranges });
                expectRanges($gauge, ranges, 'set');

                setOptions($gauge, { ranges: [range4] });
                expectRanges($gauge, [...ranges, range4], 'added');

                setOptions($gauge, { ranges: [{ name: 'range4', remove: true }] });
                expectRanges($gauge, ranges, 'removed');

                const range1 = { ...ranges[0], startValue: 0, brush: 'green' };
                setOptions($gauge, { ranges: [{ name: 'range1', startValue: 0, brush: 'green' }] });
                expectRanges($gauge, [range1, ranges[1], ranges[2]], 'changed');
            });
        });
    }
});
