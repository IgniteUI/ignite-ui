import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import { extract } from '../src/extract.mjs';
import { report } from '../src/report.mjs';

const fixture = (path) => fileURLToPath(new URL(`fixtures/${path}`, import.meta.url));
const MODULES = fixture('modules');
const STUBS = fixture('stubs');

const model = extract([MODULES, STUBS], { productVersion: '0.0.1' });
const type = (fullName) => model.types.find((candidate) => candidate.fullName === fullName);
const member = (list, name) => list.find((candidate) => candidate.name === name);

test('the model validates against the schema', () => {
    const schema = JSON.parse(fs.readFileSync(new URL('../schema/ignite-ui.api.schema.json', import.meta.url), 'utf8'));
    const validate = new Ajv2020({ allErrors: true, strict: true }).compile(schema);
    assert.ok(validate(model), JSON.stringify(validate.errors, null, 1));
});

test('finds the documented widgets and classes, and leaves out the others', () => {
    assert.deepEqual(model.types.map((candidate) => candidate.fullName), [
        'fixtureLoader',
        'ig.FixtureJSONSource',
        'ig.FixtureSource',
        'ig.scheduler.FixtureAppointment',
        'ig.spreadsheet.FixtureRange',
        'ig.spreadsheet.FixtureRangeBase',
        'ig.spreadsheet.FixtureSelectionMode',
        'ui.igFixtureBase',
        'ui.igFixtureDerived',
    ]);
    assert.deepEqual(model.excluded.types.map((candidate) => candidate.fullName).sort(),
        ['ig.FixtureHelper', 'ui.igFixtureUndocumented']);
    const codes = model.diagnostics.map((diagnostic) => diagnostic.code);
    assert.ok(codes.includes('nested-definition'), 'the dialog defined inside a method is reported');
    assert.ok(codes.includes('duplicate-definition'), 'the template is reported');
});

test('a widget: options, choices, theming classes, events, methods', () => {
    const base = type('ui.igFixtureBase');
    assert.equal(base.name, 'igFixtureBase');
    assert.equal(base.namespace, 'ui');
    assert.equal(base.base, 'ui.igWidget');
    assert.equal(base.description, 'Base widget of the fixtures.');
    // The template's stale copy of the widget is not used.
    assert.equal(base.source.file, 'infragistics.ui.fixture.js');

    const width = member(base.options, 'width');
    assert.equal(width.type, 'string|number|null');
    assert.equal(width.default, 'null');
    assert.deepEqual(width.choices.map((choice) => choice.name), ['string', 'number', 'null']);
    // %%WidgetName%% is the widget's name.
    assert.equal(width.examples[0].code, '$(".selector").igFixtureBase({ width: 300 });');

    const undocumented = member(base.options, 'undocumented');
    assert.equal(undocumented.documented, false);
    assert.equal(undocumented.default, '5');

    assert.deepEqual(base.css.map((css) => [css.name, css.value, css.documented]), [
        ['baseClass', 'ui-igfixture', true],
        ['undocumentedClass', 'ui-igfixture-undocumented', false],
    ]);

    const rendering = member(base.events, 'rendering');
    assert.equal(rendering.cancelable, true);
    assert.equal(rendering.description, 'Fired before rendering.\nReturn false to cancel it.');
    assert.deepEqual(rendering.arguments.map((argument) => argument.name), ['evt', 'ui.owner']);
    assert.equal(rendering.arguments[1].description, 'A reference to igFixtureBase.');
    assert.match(rendering.examples[0].code, /"igfixturebaserendering"/);

    assert.deepEqual(base.methods.map((method) => method.name), ['value', 'destroy']);
    const [signature] = member(base.methods, 'value').signatures;
    assert.deepEqual(signature.parameters.map((parameter) => [parameter.name, parameter.type, parameter.optional]), [
        ['newValue', 'number', true],
        ['silent', 'bool', true],
    ]);
    assert.equal(signature.parameters[1].excluded, true);
    assert.deepEqual(signature.returns, { type: 'number|object', description: 'The value, or the widget when setting it.' });
});

test('a derived widget inherits, hides, overrides and nests', () => {
    const derived = type('ui.igFixtureDerived');
    assert.deepEqual(derived.inheritance, ['ui.igFixtureBase', 'ui.igWidget']);
    assert.equal(derived.parentWidget, 'igGrid');

    const names = derived.options.map((option) => option.name);
    // @Removed@ and @Ignored@ are left out; inherited options are there.
    assert.ok(!names.includes('removedOption'));
    assert.ok(!names.includes('hiddenByDerived'));
    assert.ok(names.includes('width'));
    assert.equal(member(derived.options, 'width').inheritedFrom, 'ui.igFixtureBase');
    // Inherited documentation uses the derived widget's name.
    assert.equal(member(derived.options, 'width').examples[0].code, '$(".selector").igFixtureDerived({ width: 300 });');

    // Redeclared without a comment: the base's documentation, the derived widget's default.
    const shared = member(derived.options, 'shared');
    assert.equal(shared.description, 'Shared by both widgets.');
    assert.equal(shared.default, 'false');

    // Nested options merge with the base's.
    assert.deepEqual(member(derived.options, 'locale').options.map((option) => option.name),
        ['newButtonTitle', 'clearButtonTitle']);

    const legacy = member(derived.options, 'legacyWidth');
    assert.equal(legacy.deprecated, true);
    assert.equal(legacy.description, 'Use width instead.');
    assert.equal(legacy.examples[0].code,
        '$(".selector").igGrid({ features: [ { name: "Fixture", legacyWidth: "10px" } ] });');

    const columns = member(derived.options, 'columns');
    assert.equal(columns.elementType, 'object');
    assert.equal(columns.default, '[]');
    assert.deepEqual(columns.options.map((option) => option.name), ['key', 'align']);
    assert.deepEqual(columns.options[1].choices.map((choice) => choice.name), ['left', 'right']);

    // The @Ignored@ written before a method hides the inherited one.
    assert.deepEqual(derived.methods.map((method) => method.name), ['value']);
    assert.ok(model.excluded.members.some((entry) =>
        entry.type === 'ui.igFixtureDerived' && entry.kind === 'methods' && entry.name === 'destroy'));
    assert.ok(model.excluded.members.some((entry) =>
        entry.type === 'ui.igFixtureDerived' && entry.name === 'removedOption' && entry.reason === 'removed'));
    assert.deepEqual(derived.events.map((event) => [event.name, event.inheritedFrom]), [['rendering', 'ui.igFixtureBase']]);
});

test('a class: description, settings objects, constructor, methods, inheritance', () => {
    const source = type('ig.FixtureSource');
    assert.equal(source.kind, 'class');
    assert.equal(source.name, 'FixtureSource');
    assert.equal(source.description, 'A data source of the fixtures.');
    // %%WidgetName%% is the class's full name in a class.
    assert.equal(source.examples[0].code, 'var ds = new $.ig.FixtureSource({ type: "json" });');
    assert.deepEqual(source.options.map((option) => option.name), ['settings', 'callbacks']);
    assert.deepEqual(member(source.options, 'settings').options.map((option) => option.name), ['type', 'paging']);
    assert.equal(member(source.options, 'settings').documented, false);
    assert.equal(member(source.options, 'callbacks').description, 'Settings for the callbacks, an object of its own.');
    assert.equal(source.constructors.length, 1);
    assert.equal(source.constructors[0].parameters[0].name, 'options');
    assert.deepEqual(source.methods.map((method) => [method.name, method.documented]),
        [['dataBind', true], ['undocumentedMethod', false]]);

    const json = type('ig.FixtureJSONSource');
    assert.equal(json.base, 'ig.FixtureSource');
    const settings = member(json.options, 'settings');
    assert.deepEqual(settings.options.map((option) => [option.name, option.inheritedFrom ?? null]), [
        ['responseDataKey', null],
        ['type', 'ig.FixtureSource'],
        ['paging', 'ig.FixtureSource'],
    ]);
    // An undocumented init keeps the base's documented constructor.
    assert.equal(json.constructors[0].inheritedFrom, 'ig.FixtureSource');
    assert.ok(json.methods.some((method) => method.name === 'dataBind' && method.inheritedFrom === 'ig.FixtureSource'));
});

test('a plugin', () => {
    const loader = type('fixtureLoader');
    assert.equal(loader.plugin, true);
    assert.equal(loader.namespace, null);
    const [signature] = member(loader.methods, 'fixtureLoader').signatures;
    assert.deepEqual(signature.parameters.map((parameter) => parameter.name), ['param1', 'param2']);
    assert.deepEqual(signature.returns, { type: '$.ig.fixtureLoader', description: 'The loader.' });
});

test('stub classes of any namespace become classes in the model', () => {
    // Neither namespace is known to the tool: the spreadsheet and scheduler classes have no
    // stubs yet, and come out as classes as soon as a package has them.
    const appointment = type('ig.scheduler.FixtureAppointment');
    assert.equal(appointment.origin, 'intellisense');
    assert.equal(appointment.name, 'FixtureAppointment');
    assert.equal(appointment.namespace, 'ig.scheduler');
    assert.equal(appointment.description, 'An appointment of the fixture scheduler.');
    assert.deepEqual(appointment.methods.map((method) => method.name), ['subject']);

    const range = type('ig.spreadsheet.FixtureRange');
    assert.equal(range.description, '');
    assert.equal(range.constructors.length, 2);
    assert.deepEqual(range.constructors[1].parameters.map((parameter) =>
        [parameter.name, parameter.type, parameter.optional, parameter.integer ?? false]), [
        ['firstRow', 'Number', null, true],
        ['lastRow', 'Number', true, true],
    ]);
    assert.equal(range.constructors[1].parameters[1].description, 'The index of the last row & more.');

    const parse = member(range.methods, 'parse');
    assert.equal(parse.static, true);
    assert.deepEqual(parse.signatures[0].returns, { type: 'FixtureRange', description: 'The range.' });
    const firstRow = member(range.methods, 'firstRow');
    assert.equal(firstRow.static, false);
    assert.equal(firstRow.signatures.length, 2);
    assert.deepEqual(member(range.properties, 'maxRowCount'), {
        name: 'maxRowCount',
        static: true,
        type: 'Number',
        integer: true,
        description: 'The most rows a range can have.',
        deprecated: false,
        documented: true,
        source: { file: 'infragistics.spreadsheet_fixture.intellisense.js', line: 50 },
    });

    // The base comes from the generated code; instance members are inherited, own ones win.
    assert.equal(range.base, 'ig.spreadsheet.FixtureRangeBase');
    assert.deepEqual(range.inheritance, ['ig.spreadsheet.FixtureRangeBase']);
    assert.deepEqual(range.methods.map((method) => [method.name, method.inheritedFrom ?? null]), [
        ['parse', null],
        ['firstRow', null],
        ['clear', null],
        ['isEmpty', 'ig.spreadsheet.FixtureRangeBase'],
    ]);
});

test('a stub enumeration', () => {
    const mode = type('ig.spreadsheet.FixtureSelectionMode');
    assert.equal(mode.enum, true);
    assert.equal(mode.description, 'How cells of a fixture are selected.');
    assert.deepEqual(mode.constructors, []);
    assert.deepEqual(mode.properties.map((property) => [property.name, property.description]), [
        ['single', 'One cell at a time.'],
        ['extended', 'Any number of cells, in one or more ranges.'],
    ]);
});

test('without stubs the model has no stub classes and nothing fails', () => {
    const withoutStubs = extract([MODULES]);
    assert.ok(withoutStubs.types.every((candidate) => candidate.origin === 'comments'));
    assert.equal(withoutStubs.productVersion, null);
    assert.ok(withoutStubs.types.some((candidate) => candidate.fullName === 'ui.igFixtureDerived'));
});

test('the report lists counts and the members without a comment', () => {
    const text = report(model);
    assert.match(text, /\| ui\.igFixtureBase \| widget \| ui\.igWidget \| 4 \| 5 \| 1 \| 2 \| 1 \| 0 \|/);
    assert.match(text, /\*\*ui\.igFixtureBase\*\*: options: undocumented; css: undocumentedClass/);
    assert.match(text, /nested-definition/);
});

test('reads a file given on its own, and refuses a missing input', () => {
    const single = extract([fixture('stubs/infragistics.scheduler_fixture.intellisense.js')]);
    assert.deepEqual(single.types.map((candidate) => candidate.fullName), ['ig.scheduler.FixtureAppointment']);
    assert.throws(() => extract([fixture('missing')]), /Input not found/);
    assert.throws(() => extract([]), /No input/);
});
