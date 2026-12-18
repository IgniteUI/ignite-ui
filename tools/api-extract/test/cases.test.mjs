// Cases the main fixtures do not cover, each in a small fixture of its own under fixtures/cases.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { extract } from '../src/extract.mjs';
import { compareNames } from '../src/model.mjs';

const fixture = (name) => fileURLToPath(new URL(`fixtures/${name}`, import.meta.url));
const type = (model, fullName) => model.types.find((candidate) => candidate.fullName === fullName);
const member = (list, name) => list.find((candidate) => candidate.name === name);

test('a nested option a derived widget removes is not inherited', () => {
    const model = extract([fixture('cases/infragistics.ui.nested_hidden.js')]);
    const cols = member(type(model, 'ui.igNestedDerived').options, 'cols');
    assert.deepEqual(cols.options.map((option) => option.name), ['key']);
    assert.ok(model.excluded.members.some((entry) =>
        entry.type === 'ui.igNestedDerived' && entry.name === 'cols.old' && entry.reason === 'removed'));
    // The base keeps it.
    assert.deepEqual(member(type(model, 'ui.igNestedBase').options, 'cols').options.map((option) => option.name),
        ['key', 'old']);
});

test('an option that holds nested options is an object, or an array of them, when its comment does not say', () => {
    const model = extract([fixture('cases/infragistics.ui.nested_types.js')]);
    const options = type(model, 'ui.igNestedTypes').options;
    assert.deepEqual(options.map((option) => [option.name, option.type, option.elementType ?? null]), [
        ['paging', 'object', null],
        ['columnSettings', 'array', 'object'],
        ['sorting', 'string|object', null],
    ]);
});

test('the comment of a class\'s first member, with its attributes, is not the class\'s description', () => {
    const model = extract([fixture('cases/infragistics.class_descriptions.js')]);
    assert.equal(type(model, 'ig.FixtureRule').description, '');

    const exporter = type(model, 'ig.FixtureExporter');
    assert.equal(exporter.description, '');
    const callbacks = member(exporter.options, 'callbacks');
    assert.equal(callbacks.documented, true);
    assert.equal(callbacks.description, 'Callbacks for the exporter events.');
    assert.deepEqual(callbacks.options.map((option) => option.name), ['cellExported']);
});

test('the markers of a class description before a method are not the method\'s', () => {
    const model = extract([fixture('cases/infragistics.class_descriptions.js')]);
    const thing = type(model, 'ig.FixtureThing');
    assert.equal(thing.description, 'The thing class.');
    assert.equal(thing.deprecated, true);
    assert.deepEqual(thing.methods.map((method) => [method.name, method.deprecated]), [['first', false], ['second', false]]);
});

test('lines meant as grammar are reported, whatever the comment documents', () => {
    const model = extract([fixture('cases/infragistics.ui.unparsed.js')]);
    const reported = model.diagnostics
        .filter((diagnostic) => diagnostic.code === 'unparsed-line')
        .map((diagnostic) => diagnostic.message);
    assert.deepEqual(reported.sort(), [
        'class ig.FixtureUnparsed: //returnType="bool"',
        'ui.igUnparsed event childCreating: cancel="true"',
        'ui.igUnparsed method pathOf: paramType="object" returnType="string" The record, and the return value on its line. | ' +
            'eventArgument="ui.owner" argType="object" An argument, which a method does not have.',
        'ui.igUnparsed method value: * returnType="object"',
        'ui.igUnparsed option formatter: paramType="function" optional="true" An option written as a parameter.',
        'ui.igUnparsed option validate: paramType="string" A parameter of the callback, which an option does not have.',
        'ui.igUnparsed option width: * paramType="number"',
        'ui.igUnparsed theming class baseClass: type=string',
        'widget ui.igUnparsed: returnType=widget',
    ]);
});

test('a "use strict" directive may stand between the description of a widget and the widget', () => {
    const model = extract([fixture('cases/infragistics.ui.use_strict.js')]);
    assert.equal(type(model, 'ui.igStrictBase').description, 'The base widget. Its description stands before the directive.');
    // A comment further up is not the description of the next widget.
    assert.equal(type(model, 'ui.igStrictDerived').description, '');
});

test('theming classes written as joined string literals are one string', () => {
    const model = extract([fixture('cases/infragistics.ui.use_strict.js')]);
    const css = type(model, 'ui.igStrictBase').css;
    assert.equal(member(css, 'container').value, 'ui-strict ui-widget ui-widget-content ui-corner-all');
    // Anything but string literals stays as written.
    assert.equal(member(css, 'header').value, '"ui-strict-header " + $.ui.igStrictBase.headerClass');
});

test('an option says whether it is optional, and lines below a choice belong to the choice', () => {
    const model = extract([fixture('cases/infragistics.ui.use_strict.js')]);
    const options = type(model, 'ui.igStrictBase').options;
    assert.deepEqual(['serverUrl', 'catalog', 'plain'].map((name) => member(options, name).optional), [false, true, null]);

    const spinDelta = member(options, 'spinDelta');
    assert.equal(spinDelta.description, 'The delta of a spin.\nPeriods without a value use 1.');
    assert.equal(member(spinDelta.choices, 'object').description, 'A value per period, in the format:\n{ hours: 1, minutes: 30 }');
});

test('an attribute on the first line that the grammar does not have is reported and not read', () => {
    const model = extract([fixture('cases/infragistics.ui.use_strict.js')]);
    const reported = model.diagnostics
        .filter((diagnostic) => diagnostic.code === 'unparsed-line')
        .map((diagnostic) => diagnostic.message);
    // cancel="true" on the option `exporting` is not among them: handlers written as options carry it.
    assert.deepEqual(reported.sort(), [
        'ui.igStrictBase option legacy: deprecated="true"',
        'ui.igStrictBase option width: typle="number"',
    ]);
    const options = type(model, 'ui.igStrictBase').options;
    assert.equal(member(options, 'width').type, null);
    assert.equal(member(options, 'width').description, 'The width, with its type misspelt.');
    assert.equal(member(options, 'legacy').deprecated, false);
    assert.equal(member(options, 'exporting').type, 'function');
});

test('a member whose comment has only a code sample takes the description of its base', () => {
    const model = extract([fixture('cases/infragistics.ui.use_strict.js')]);
    const derived = type(model, 'ui.igStrictDerived');
    const destroy = member(derived.methods, 'destroy');
    assert.equal(destroy.inheritedFrom, undefined);
    assert.equal(destroy.documented, true);
    assert.deepEqual(destroy.signatures[0], {
        description: 'Destroys the widget.',
        examples: [{ code: '$(".selector").igStrictDerived("destroy");', language: null }],
        parameters: [],
        returns: { type: 'object', description: 'The widget.' },
    });
    // A description of its own stays.
    assert.equal(member(derived.methods, 'refresh').signatures[0].description, 'Refreshes the derived widget.');
});

test('a stub base keeps its own members when a class with comments derives from it', () => {
    // The class with comments is read, and resolved, before the stubs.
    const model = extract([fixture('cases/stub-base')]);
    const stub = type(model, 'ig.ns.FixtureA');
    assert.deepEqual(stub.properties.map((property) => property.name), ['size']);
    assert.equal(stub.constructors.length, 1);
    assert.deepEqual(stub.methods.map((method) => [method.name, method.static ?? false]), [['create', true], ['go', false]]);

    const derived = type(model, 'ig.FixtureZed');
    assert.deepEqual(derived.inheritance, ['ig.ns.FixtureA']);
    // Its own go; the base's static create is not inherited.
    assert.deepEqual(derived.methods.map((method) => [method.name, method.inheritedFrom ?? null]), [['go', null]]);
});

test('a stub class inherits from the nearest base that has a stub', () => {
    const model = extract([fixture('cases/stub-chain')]);
    const last = type(model, 'ig.chain.FixtureC');
    assert.deepEqual(last.inheritance, ['ig.chain.FixtureB', 'ig.chain.FixtureA']);
    assert.deepEqual(last.methods.map((method) => [method.name, method.inheritedFrom ?? null]), [
        ['run', null],
        ['go', 'ig.chain.FixtureA'],
    ]);
});

test('names are ordered the same way whatever the locale', () => {
    assert.deepEqual(['ig.b', 'ig.excel.A', 'ig.B', 'ig.a', 'ig.Date', 'ig.documentsCore.X'].sort(compareNames),
        ['ig.a', 'ig.B', 'ig.b', 'ig.Date', 'ig.documentsCore.X', 'ig.excel.A']);
    // Neither the files nor the types are sorted with the locale.
    const localeCompare = String.prototype.localeCompare;
    String.prototype.localeCompare = () => {
        throw new Error('sorted with the locale');
    };
    try {
        const model = extract([fixture('modules'), fixture('stubs')]);
        assert.ok(model.types.length > 0);
    } finally {
        String.prototype.localeCompare = localeCompare;
    }
});

test('the command line fails, and writes nothing, when nothing is documented', () => {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'api-extract-'));
    try {
        const out = path.join(folder, 'model.json');
        const result = spawnSync(process.execPath,
            [fileURLToPath(new URL('../src/cli.mjs', import.meta.url)), fixture('cases/minified'), '--out', out],
            { encoding: 'utf8' });
        assert.equal(result.status, 1);
        assert.match(result.stderr, /No documented widget or class/);
        assert.match(result.stderr, /debug\/js/);
        assert.equal(fs.existsSync(out), false);
    } finally {
        fs.rmSync(folder, { recursive: true, force: true });
    }
});
