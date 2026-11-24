// igRadialGauge for the gauge specs: loading it, creating a gauge in the fixture, and reading what it
// drew.
//
// igRadialGauge (`infragistics.ui.radialgauge.js`) and its gauge (`infragistics.radialgauge.js`,
// the cross-platform `XamRadialGauge`) come from the xplatform package. The gauge draws on a canvas,
// so the specs do not look at pixels: they read what it exports as visual data (`exportVisualData`),
// the paths of its backing, scale, needle, tick marks and ranges and the place of its labels, in
// pixels of the canvas.
import { afterEach, expect } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { itemsOf } from '../chart/chart.js';

/** The served path of the xplatform package's modules. */
const XPLATFORM_MODULES = '/node_modules/@infragistics/ignite-ui-xplatform/Debug/js/modules';

/** Adds an element that loads `url` to the page's `<head>` and resolves once it has loaded. */
function addToHead(element, url) {
    return new Promise((resolve, reject) => {
        element.addEventListener('load', () => resolve(), { once: true });
        element.addEventListener('error', () => reject(new Error(`Could not load ${url}`)), { once: true });
        document.head.appendChild(element);
    });
}

/**
 * Loads igRadialGauge. `infragistics.ui.radialgauge.js` of the xplatform package (25.1.86) names
 * `./infragistucs.util.jquery` among its AMD dependencies, a misspelling of
 * `./infragistics.util.jquery`, which `loadIgnite` cannot resolve (nor can an AMD loader;
 * Infragistics-Developer-Tools/dev-tools#4246). So this loads the dependencies the widget means with
 * `loadIgnite`, and then the widget's script and its structure style sheet the way a page with script
 * tags does. Returns the page's jQuery.
 */
export async function loadRadialGauge() {
    const $ = await loadIgnite({ modules: ['infragistics.util.jquery', 'infragistics.ui.widget', 'infragistics.dv_jquerydom', 'infragistics.radialgauge'] });
    if (!$.ui.igRadialGauge) {
        const style = document.createElement('link');
        style.rel = 'stylesheet';
        style.href = '/node_modules/ignite-ui/src/css/structure/modules/infragistics.ui.radialgauge.css';
        await addToHead(style, style.href);
        const script = document.createElement('script');
        script.src = `${XPLATFORM_MODULES}/infragistics.ui.radialgauge.js`;
        await addToHead(script, script.src);
    }
    return $;
}

/** The size of the old page's gauge, and its centre and radius: half its width or height, whichever is smaller. */
export const WIDTH = 500;
export const HEIGHT = 600;
export const CENTER = { x: WIDTH / 2, y: HEIGHT / 2 };
export const RADIUS = Math.min(WIDTH, HEIGHT) / 2;

/** The old page's scale: from 0 to 10, every 1, labelled every 1, from 165° clockwise to 50°. */
export const OLD_OPTIONS = {
    width: `${WIDTH}px`,
    height: `${HEIGHT}px`,
    interval: 1,
    labelInterval: 1,
    value: 0,
    centerX: 0.5,
    centerY: 0.5,
    minimumValue: 0,
    maximumValue: 10,
    scaleOversweep: 0,
    scaleBrush: 'lightgrey',
    scaleStartAngle: 165,
    scaleEndAngle: 50,
    scaleSweepDirection: 'clockwise',
    radiusMultiplier: 1,
};

/**
 * Creates an igRadialGauge with the old page's options and `options` on a `<div>` with a unique id in
 * the fixture. The gauge is destroyed after the test.
 */
export function createGauge(options) {
    const $gauge = mount('igRadialGauge', { ...OLD_OPTIONS, ...options });
    created.push($gauge);
    return $gauge;
}

const created = [];

// Destroying an igRadialGauge with an arrange pending leaves a timer behind that throws: the gauge
// arranges itself on a timer after it is created and after an option changes (`scheduleArrange` of
// `XamRadialGaugeView`), and `destroy` does not cancel it. When it runs, the gauge's renderer is gone
// and `getFontForClass` of `infragistics.dv_core.js` throws "Cannot read properties of null (reading
// 'startCSSQuery')" (xplatform package 25.1.86, Infragistics-Developer-Tools/dev-tools#4245). A gauge
// that has drawn and has nothing pending destroys cleanly. So the specs destroy their gauges
// themselves, before the harness would, and drop the arrange that was still pending, which would only
// fail the next test.
afterEach(() => {
    for (const $gauge of created.splice(0)) {
        const widget = $gauge.data('igRadialGauge');
        if (widget) {
            const view = widget._radialGauge.view();
            $gauge.igRadialGauge('destroy');
            view.__scheduled = false;
        }
    }
});

/** Sets `options` on the gauge one by one, as the old page did, and lets it draw them. */
export function setOptions($gauge, options) {
    for (const [key, value] of Object.entries(options)) {
        $gauge.igRadialGauge('option', key, value);
    }
    $gauge.igRadialGauge('flush');
}

/** What the gauge drew, as visual data. */
export function visualData($gauge) {
    $gauge.igRadialGauge('flush');
    return $gauge.igRadialGauge('exportVisualData');
}

/** The points of the first figure of a path of the visual data, as `{ x, y }`. */
export function pathPoints(path) {
    const figures = path.getPoints(new window.jQuery.ig.GetPointsSettings());
    return figures.count() === 0 ? [] : itemsOf(figures.item(0)).map((point) => ({ x: point.x(), y: point.y() }));
}

/** The points of a path that differ from the one before them: a figure repeats a point where its segments meet. */
export function distinctPoints(points, tolerance = 0.001) {
    return points.filter((point, index) => points.findIndex((other) => near(other, point, tolerance)) === index);
}

const near = (a, b, tolerance) => Math.abs(a.x - b.x) <= tolerance && Math.abs(a.y - b.y) <= tolerance;

/** The point at `angle` degrees (clockwise from the right, as the gauge measures them) and `extent` of the radius from the centre. */
export function pointAt(angle, extent) {
    const radians = (angle * Math.PI) / 180;
    return { x: CENTER.x + (Math.cos(radians) * extent * RADIUS), y: CENTER.y + (Math.sin(radians) * extent * RADIUS) };
}

/** Expects `points` to be `expected`, in any order, each coordinate within `tolerance` pixels. */
export function expectSamePoints(points, expected, what, tolerance = 0.01) {
    expect(points.length, `number of points of ${what}`).toBe(expected.length);
    for (const point of expected) {
        expect(points.some((actual) => near(actual, point, tolerance)), `${what} has a point at ${point.x}, ${point.y}: ${JSON.stringify(points)}`).toBe(true);
    }
}

/** Expects `points` to include each of `expected`, each coordinate within `tolerance` pixels. */
export function expectPointsAmong(points, expected, what, tolerance = 0.01) {
    for (const point of expected) {
        expect(points.some((actual) => near(actual, point, tolerance)), `${what} has a point at ${point.x}, ${point.y}`).toBe(true);
    }
}

/** A color of the visual data as `{ r, g, b }`. */
export function rgb(brush) {
    const color = brush.toColor();
    return { r: color.r(), g: color.g(), b: color.b() };
}
