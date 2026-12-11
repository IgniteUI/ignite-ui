// Compares the coverage of a test run with that of a baseline run, and fails when it is lower.
//
//   npm run coverage:compare -- --base <coverage-summary.json> [--current coverage/coverage-summary.json]
//                               [--tolerance 0.01]
//
// Both files are Vitest's json-summary reports (coverage/coverage-summary.json). CI runs this on every
// pull request, with the baseline taken from the master commit the pull request merges into. A metric
// (lines, statements, functions, branches) fails when it falls more than <tolerance> percentage points
// below the baseline. The percentages are worked out from the covered and total counts: the `pct`
// fields of the report are rounded to two decimals, which is too coarse for a small tolerance.
// Unchanged sources give the same coverage from run to run, within a line or so of timer-dependent code.
//
// Writes a Markdown report to standard output, and to the job summary when $GITHUB_STEP_SUMMARY is set.
// Exits with 1 when coverage fell.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const METRICS = ['lines', 'statements', 'functions', 'branches'];
// Allowance for floating-point error in the percentages (9000/10000 against 8999/10000 gives a change
// of -0.010000000000005), so that a fall of exactly the tolerance passes. One line of Source/ClientUI
// is about 0.003 percentage points, far above it.
const EPSILON = 1e-9;
// The files listed by how much their line coverage fell, at most this many.
const MAX_FILES = 20;

const { values } = parseArgs({
    options: {
        base: { type: 'string' },
        current: { type: 'string', default: path.join(ROOT, 'coverage/coverage-summary.json') },
        tolerance: { type: 'string', default: '0.01' },
    },
});
if (!values.base) {
    throw new Error('Pass the baseline report with --base <coverage-summary.json>.');
}
const tolerance = Number(values.tolerance);
if (!Number.isFinite(tolerance) || tolerance < 0) {
    throw new Error(`"${values.tolerance}" is not a tolerance in percentage points, such as 0.01.`);
}

const base = readSummary(values.base);
const current = readSummary(values.current);

const rows = METRICS.map((metric) => {
    const before = percent(base.total[metric]);
    const after = percent(current.total[metric]);
    const change = after - before;
    return { metric, before, after, change, failed: change < -(tolerance + EPSILON) };
});
const failed = rows.some((row) => row.failed);

const lines = [
    '### Coverage of `Source/ClientUI` against `master`',
    '',
    '| Metric | `master` | This pull request | Change |',
    '| --- | ---: | ---: | ---: |',
    ...rows.map((row) => `| ${row.metric} | ${format(row.before, base.total[row.metric])} | `
        + `${format(row.after, current.total[row.metric])} | ${signed(row.change)}${row.failed ? ' ❌' : ''} |`),
    '',
    failed
        ? `Coverage fell by more than ${tolerance} percentage points. Add tests for the code that lost coverage.`
        : `No metric fell by more than ${tolerance} percentage points.`,
];

const dropped = fileDrops();
if (dropped.length) {
    lines.push('', 'Files whose covered lines fell:', '', '| File | `master` | This pull request |', '| --- | ---: | ---: |');
    for (const { file, before, after } of dropped.slice(0, MAX_FILES)) {
        lines.push(`| \`${file}\` | ${before.covered}/${before.total} | ${after ? `${after.covered}/${after.total}` : 'removed'} |`);
    }
    if (dropped.length > MAX_FILES) {
        lines.push('', `And ${dropped.length - MAX_FILES} more.`);
    }
}

const report = lines.join('\n') + '\n';
process.stdout.write(report);
if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}
if (failed && process.env.GITHUB_ACTIONS) {
    const fell = rows.filter((row) => row.failed).map((row) => `${row.metric} ${signed(row.change)}`).join(', ');
    console.log(`::error title=Coverage fell::Coverage of Source/ClientUI fell below master (${fell} percentage points); the job summary lists the files.`);
}
process.exitCode = failed ? 1 : 0;

function readSummary(file) {
    const summary = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const metric of METRICS) {
        const { covered, total } = summary.total?.[metric] ?? {};
        if (!Number.isInteger(covered) || !Number.isInteger(total)) {
            throw new Error(`${file} is not a coverage summary: it has no ${metric} totals.`);
        }
    }
    return summary;
}

function percent({ covered, total }) {
    return total ? (100 * covered) / total : 100;
}

function format(value, { covered, total }) {
    return `${value.toFixed(4)}% (${covered}/${total})`;
}

function signed(value) {
    return `${value >= 0 ? '+' : '−'}${Math.abs(value).toFixed(4)}`;
}

// The files whose number of covered lines fell, most first. The reports key files by absolute path,
// which differs between runs only in the checkout folder: compare them relative to `Source/`.
function fileDrops() {
    const byFile = (summary) => new Map(Object.entries(summary)
        .filter(([file]) => file !== 'total')
        .map(([file, metrics]) => [relative(file), metrics.lines]));
    const before = byFile(base);
    const after = byFile(current);
    return [...before]
        .map(([file, lines]) => ({ file, before: lines, after: after.get(file) }))
        .filter(({ before: was, after: now }) => (now?.covered ?? 0) < was.covered)
        .sort((a, b) => (b.before.covered - (b.after?.covered ?? 0)) - (a.before.covered - (a.after?.covered ?? 0)));
}

function relative(file) {
    const normalized = file.replaceAll('\\', '/');
    const index = normalized.lastIndexOf('/Source/');
    return index === -1 ? normalized : normalized.slice(index + 1);
}
