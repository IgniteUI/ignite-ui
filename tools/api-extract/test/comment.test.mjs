import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dedent, isDirective, parseComment, readAttributes } from '../src/comment.mjs';

test('reads the attributes at the start of a text', () => {
    assert.deepEqual(readAttributes('type="bool" cancel=\'true\' The rest.'), {
        attributes: { type: 'bool', cancel: 'true' },
        rest: 'The rest.',
    });
    assert.deepEqual(readAttributes('No attributes.'), { attributes: {}, rest: 'No attributes.' });
});

test('removes the indentation all lines share', () => {
    assert.deepEqual(dedent(['\t\tvar a;', '', '\t\t\tb();']), ['var a;', '', '\tb();']);
});

test('reads an option: type, description, code sample and choices', () => {
    const parsed = parseComment(` type="string|number|null" The width.
		Can be in pixels.
		\`\`\`
			$(".selector").igGrid({ width: 300 });
		\`\`\`
			string type="string" Pixels or percents.
			number type="number" Pixels.
			null type="object" Fits the content.
	`);
    assert.equal(parsed.attributes.type, 'string|number|null');
    assert.equal(parsed.description, 'The width.\nCan be in pixels.');
    assert.deepEqual(parsed.examples, [{ code: '$(".selector").igGrid({ width: 300 });', language: null }]);
    assert.deepEqual(parsed.choices, [
        { name: 'string', type: 'string', description: 'Pixels or percents.' },
        { name: 'number', type: 'number', description: 'Pixels.' },
        { name: 'null', type: 'object', description: 'Fits the content.' },
    ]);
});

test('reads a line that starts with one of the alternatives of the type as a choice', () => {
    const parsed = parseComment(` type="string|number"
		The height.
		string The height in pixels or percents.
		number The height in pixels.`);
    assert.equal(parsed.description, 'The height.');
    assert.deepEqual(parsed.choices.map((choice) => [choice.name, choice.type]), [['string', null], ['number', null]]);
});

test('does not read a description that starts with a type word as a choice', () => {
    const parsed = parseComment(' type="string|number" string values are trimmed.');
    assert.equal(parsed.description, 'string values are trimmed.');
    assert.deepEqual(parsed.choices, []);
});

test('reads an event: cancel, arguments and the text between the sample and the arguments', () => {
    const parsed = parseComment(` cancel="true" Fired before data binding.
		\`\`\`js
			$(document).on("iggriddatabinding", ".selector", function (evt, ui) {});
		\`\`\`
		Return false to cancel data binding.
		eventArgument="evt" argType="event" jQuery event object.
		eventArgument="ui.owner" argType="object" The grid.`);
    assert.equal(parsed.attributes.cancel, 'true');
    assert.equal(parsed.description, 'Fired before data binding.\nReturn false to cancel data binding.');
    assert.equal(parsed.examples[0].language, 'js');
    assert.deepEqual(parsed.eventArguments, [
        { name: 'evt', type: 'event', description: 'jQuery event object.' },
        { name: 'ui.owner', type: 'object', description: 'The grid.' },
    ]);
});

test('reads a method: parameters in order, optional, excluded and the return value', () => {
    const parsed = parseComment(` Gets a cell value.
		paramType="number|string" The row.
		paramType="string" optional="true" The column.
		paramType="bool" excluded="true" - internal
		excluded="true"
		returnType="object" The value.`);
    assert.deepEqual(parsed.parameters, [
        { type: 'number|string', optional: null, excluded: false, description: 'The row.' },
        { type: 'string', optional: true, excluded: false, description: 'The column.' },
        { type: 'bool', optional: null, excluded: true, description: 'internal' },
        { type: null, optional: null, excluded: true, description: '' },
    ]);
    assert.deepEqual(parsed.returns, { type: 'object', description: 'The value.' });
    assert.equal(parsed.description, 'Gets a cell value.');
});

test('reads the loader spelling of a return value', () => {
    const parsed = parseComment(' Loads.\n returns="object" type="$.ig.loaderClass" The loader.');
    assert.deepEqual(parsed.returns, { type: '$.ig.loaderClass', description: 'The loader.' });
});

test('finds the markers anywhere and removes them from the text', () => {
    assert.deepEqual(parseComment(' @Deprecated@ type="bool" Use another option.').markers,
        { deprecated: true, removed: false, ignored: false, inherited: false });
    const removed = parseComment(' @Removed@ type="string" Removed in 17.2.');
    assert.equal(removed.markers.removed, true);
    assert.equal(removed.attributes.type, 'string');
    assert.equal(removed.description, 'Removed in 17.2.');
    const ignored = parseComment(' type="text|password" @Ignored@');
    assert.equal(ignored.markers.ignored, true);
    assert.equal(ignored.attributes.type, 'text|password');
    assert.equal(parseComment('\n\t@Ignored@\n').markers.ignored, true);
});

test('reads @Inherited@ as a marker: the comment\'s own type, cancel and text document the member', () => {
    // igHierarchicalGrid repeats igGrid's options and events with this marker.
    const option = parseComment(` @Inherited@ type="string|number|null" Defines the grid width.
			string type="string" In pixels or percents.
			null type="object" Fits the columns.`);
    assert.equal(option.markers.inherited, true);
    assert.equal(option.attributes.type, 'string|number|null');
    assert.equal(option.description, 'Defines the grid width.');
    assert.deepEqual(option.choices.map((choice) => choice.name), ['string', 'null']);

    const event = parseComment(' @Inherited@ cancel="true" Event fired before data binding.\n eventArgument="evt" argType="event" The event.');
    assert.equal(event.attributes.cancel, 'true');
    assert.equal(event.description, 'Event fired before data binding.');
    assert.deepEqual(event.unparsed, []);
});

test('a line indented deeper than a parameter, return value or event argument continues it', () => {
    const parsed = parseComment(` Deselects all items.
			\`\`\`
				$(".selector").igCombo("deselectAll");
			\`\`\`
				paramType="object" optional="true" Options of the method.
					focusCombo (boolean): Focuses the combo.
					keepInputText (boolean): Keeps the input text.
				paramType="object" optional="true" The browser event.
				returnType="object" An object with:
					combo (object): This combo.
				Also a line of the description, at the indentation of the grammar.`);
    assert.equal(parsed.description, 'Deselects all items.\nAlso a line of the description, at the indentation of the grammar.');
    assert.deepEqual(parsed.parameters.map((parameter) => parameter.description), [
        'Options of the method.\nfocusCombo (boolean): Focuses the combo.\nkeepInputText (boolean): Keeps the input text.',
        'The browser event.',
    ]);
    assert.equal(parsed.returns.description, 'An object with:\ncombo (object): This combo.');

    const argument = parseComment(' Fired.\n\teventArgument="ui.owner" argType="object" The grid,\n\t\twhich fired it.');
    assert.equal(argument.eventArguments[0].description, 'The grid,\nwhich fired it.');
});

test('a line indented deeper than a choice continues it', () => {
    const parsed = parseComment(` type="number|object" The delta of a spin.
			number type="number" Applied to every period.
			object type="object" A value per period, in the format:
				{ hours: 1, minutes: 30 }
			Periods without a value use 1.`);
    assert.equal(parsed.description, 'The delta of a spin.\nPeriods without a value use 1.');
    assert.deepEqual(parsed.choices, [
        { name: 'number', type: 'number', description: 'Applied to every period.' },
        { name: 'object', type: 'object', description: 'A value per period, in the format:\n{ hours: 1, minutes: 30 }' },
    ]);
});

test('an empty line, a code sample or the comment\'s opening line ends a continuation', () => {
    // The return value is on the line the comment opens on: its indentation says nothing.
    const opening = parseComment(` 	returnType="bool"
				Returns true if the notification is visible.`);
    assert.deepEqual(opening.returns, { type: 'bool', description: '' });
    assert.equal(opening.description, 'Returns true if the notification is visible.');

    const separated = parseComment(` Gets a value.
			paramType="string" The key.

				An indented paragraph of the description.
			\`\`\`
				var value = grid.value("key");
			\`\`\`
				After the sample.`);
    assert.equal(separated.parameters[0].description, 'The key.');
    assert.equal(separated.description, 'Gets a value.\n\nAn indented paragraph of the description.\nAfter the sample.');
});

test('a code sample on one line keeps its first word', () => {
    assert.deepEqual(parseComment(' Sets it.\n ```var x = 1;```').examples, [{ code: 'var x = 1;', language: null }]);
    assert.deepEqual(parseComment(' ```grid.igGrid("option");```').examples,
        [{ code: 'grid.igGrid("option");', language: null }]);
    // A word alone after the backticks is the language; code after the backticks is code.
    assert.deepEqual(parseComment(' A.\n ```js\n var a = 1;\n ```').examples, [{ code: 'var a = 1;', language: 'js' }]);
    assert.deepEqual(parseComment(' A.\n ```var a = 1;\n var b = 2;\n ```').examples,
        [{ code: 'var a = 1;\n var b = 2;', language: null }]);
});

test('lists lines meant as grammar that are not written as it', () => {
    const parsed = parseComment(` returns summaries data
			 * returnType="object"
			returnType=element
			//paramType="string" The id.
			cancel="true"
			The type=radio inputs are validated as a group.`);
    assert.deepEqual(parsed.unparsed, [
        '* returnType="object"',
        'returnType=element',
        '//paramType="string" The id.',
        'cancel="true"',
    ]);
    assert.equal(parsed.returns, null);
    // They stay in the description, as written.
    assert.match(parsed.description, /^returns summaries data\n\* returnType="object"\nreturnType=element/);
});

test('keeps an unclosed code sample and flags it', () => {
    const parsed = parseComment(' A method.\n ```\n var a = 1;\n');
    assert.deepEqual(parsed.examples, [{ code: 'var a = 1;', language: null, unclosed: true }]);
});

test('lists lines that start with attributes the grammar does not know', () => {
    const parsed = parseComment(' A method.\n paremType="object" The parent.');
    assert.deepEqual(parsed.unparsed, ['paremType="object" The parent.']);
    assert.deepEqual(parsed.parameters, []);
});

test('recognizes directives to linters', () => {
    assert.equal(isDirective(' jshint eqnull:true '), true);
    assert.equal(isDirective('global MSApp'), true);
    assert.equal(isDirective(' Gets the value. '), false);
});
