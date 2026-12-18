// The grammar of the API doc comments in the widget and class sources:
//
//   /* [@Deprecated@|@Removed@|@Ignored@|@Inherited@] [type="..."] [cancel="true"] Description,
//      in Markdown, over as many lines as needed.
//      ```
//          fenced code sample
//      ```
//      value type="string" one line per enumerated choice of an option
//      eventArgument="ui.owner" argType="object" one line per argument of an event
//      paramType="string" optional="true" one line per parameter of a method, in order
//          a line indented deeper than a choice, argument, parameter or return value continues it
//      returnType="object" what a method returns
//   */
//
// A comment is turned into its parts here; which parts apply depends on what it documents.

// `@Inherited@` marks a member a widget documents again with the text of the widget it mirrors
// (igHierarchicalGrid repeats igGrid's options); the comment's own text describes it.
const MARKERS = {
    deprecated: '@Deprecated@',
    removed: '@Removed@',
    ignored: '@Ignored@',
    inherited: '@Inherited@',
};

// Attributes that start a line of their own: an event argument, a parameter, a return value.
// `returns` with `type` is the older spelling of `returnType`, used by the loader.
const LINE_ATTRIBUTES = new Set(['eventArgument', 'argType', 'paramType', 'returnType', 'returns']);

// A line that starts with one of these and `=`, perhaps after a stray `*` or `//`, is meant as
// grammar; when it is not read as such (`* returnType="object"`, `returnType=element`), it is
// listed in `unparsed`, so the comment can be repaired.
const LOOKS_LIKE_GRAMMAR = new RegExp(`^(?:\\*+|//+)?\\s*(?:${[
    ...LINE_ATTRIBUTES, 'type', 'cancel', 'optional', 'excluded',
].join('|')})\\s*=`);

/** The width of a line's indentation, a tab counting as four columns. */
function indentWidth(line) {
    return /^[ \t]*/.exec(line)[0].replace(/\t/g, '    ').length;
}

/**
 * Reads the `name="value"` pairs at the start of a text.
 *
 * @param {string} text
 * @returns {{ attributes: Record<string, string>, rest: string }}
 */
export function readAttributes(text) {
    const attributes = {};
    let rest = text;
    for (;;) {
        const match = /^\s*([A-Za-z][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/.exec(rest);
        if (!match) {
            break;
        }
        attributes[match[1]] = match[2] ?? match[3];
        rest = rest.slice(match[0].length);
    }
    return { attributes, rest: rest.trim() };
}

/**
 * Removes the indentation that all non-empty lines share.
 *
 * @param {string[]} lines
 * @returns {string[]}
 */
export function dedent(lines) {
    let prefix = null;
    for (const line of lines) {
        if (!line.trim()) {
            continue;
        }
        const indent = /^[ \t]*/.exec(line)[0];
        if (prefix === null) {
            prefix = indent;
        } else {
            let i = 0;
            while (i < prefix.length && i < indent.length && prefix[i] === indent[i]) {
                i++;
            }
            prefix = prefix.slice(0, i);
        }
    }
    const size = prefix ? prefix.length : 0;
    return lines.map((line) => (line.trim() ? line.slice(size) : ''));
}

/**
 * Joins description lines: trims them, drops leading and trailing empty lines, and keeps at
 * most one empty line in a row.
 *
 * @param {string[]} lines
 * @returns {string}
 */
function joinLines(lines) {
    return lines
        .map((line) => line.trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

/**
 * @typedef {object} ParsedComment
 * @property {{ deprecated: boolean, removed: boolean, ignored: boolean, inherited: boolean }} markers
 * @property {Record<string, string>} attributes - The attributes before the description:
 *   `type`, `cancel`, `parentWidgetName`, `pluginName` and any other.
 * @property {string} description - Markdown, without the code samples.
 * @property {{ code: string, language: string | null }[]} examples - The fenced code samples.
 * @property {{ name: string, type: string | null, description: string }[]} choices
 * @property {{ name: string, type: string, description: string }[]} eventArguments
 * @property {{ type: string, optional: boolean | null, excluded: boolean, description: string,
 *   attributes: Record<string, string> }[]} parameters - In the order of the method's parameters.
 * @property {{ type: string, description: string } | null} returns
 * @property {string[]} unparsed - Lines that look like grammar but could not be read. They are
 *   kept in the description.
 * @property {{ parameters: string[], returns: string[], eventArguments: string[] }} lines - The
 *   source lines of the parameters, return value and event arguments.
 */

/**
 * Parses the text of a block comment (without the comment delimiters).
 *
 * @param {string} text
 * @param {object} [options]
 * @param {boolean} [options.typeChoices] - Read lines that start with one of the alternatives of
 *   the `type` attribute (`string The width in pixels.` under `type="string|number"`) as choices.
 * @returns {ParsedComment}
 */
export function parseComment(text, { typeChoices = true } = {}) {
    const lines = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');

    // Code samples first, so nothing inside them is read as grammar. `textLines` keeps the other
    // lines with their position: `first` is the line the comment opens on, whose indentation
    // cannot be compared with the others', and `afterSample` a line a code sample precedes.
    const examples = [];
    const textLines = [];
    let afterSample = false;
    for (let i = 0; i < lines.length; i++) {
        const fence = /^\s*```(.*)$/.exec(lines[i]);
        if (!fence) {
            textLines.push({ text: lines[i], first: i === 0, afterSample });
            afterSample = false;
            continue;
        }
        afterSample = true;
        const rest = fence[1].trim();
        // A sample on the opening line itself: ```$(".selector").igGrid();```
        if (rest.endsWith('```')) {
            examples.push({ code: rest.slice(0, -3).trim(), language: null });
            continue;
        }
        // A language is a word alone after the backticks; anything else there is code.
        const language = /^[\w-]+$/.test(rest) ? rest : null;
        const code = [];
        let closed = false;
        if (rest && !language) {
            code.push(rest);
        }
        for (i++; i < lines.length; i++) {
            const end = /^(.*?)```\s*$/.exec(lines[i]);
            if (end) {
                if (end[1].trim()) {
                    code.push(end[1]);
                }
                closed = true;
                break;
            }
            code.push(lines[i]);
        }
        examples.push({
            code: dedent(code).join('\n').replace(/^\n+|\s+$/g, ''),
            language,
            ...(closed ? {} : { unclosed: true }),
        });
    }

    // Markers can be anywhere in the text.
    const markers = { deprecated: false, removed: false, ignored: false, inherited: false };
    const unmarked = textLines.map((line) => {
        let result = line.text;
        for (const [key, marker] of Object.entries(MARKERS)) {
            if (result.includes(marker)) {
                markers[key] = true;
                result = result.split(marker).join(' ');
            }
        }
        return { ...line, text: result };
    });

    // The attributes before the description, on its first line.
    let attributes = {};
    const firstLine = unmarked.find((line) => line.text.trim());
    if (firstLine) {
        const head = readAttributes(firstLine.text);
        if (Object.keys(head.attributes).some((name) => LINE_ATTRIBUTES.has(name))) {
            // The comment starts with a parameter or an event argument: no head attributes.
        } else {
            attributes = head.attributes;
            firstLine.text = head.rest;
        }
    }

    const typeAlternatives = typeChoices && attributes.type && attributes.type.includes('|') ?
        new Set(attributes.type.split('|').map((value) => value.trim())) :
        null;

    const description = [];
    const choices = [];
    const eventArguments = [];
    const parameters = [];
    const unparsed = [];
    // The source lines of the structured parts, so a reader can report those that do not apply
    // to what the comment documents (a paramType line in the comment of an option).
    const grammarLines = { parameters: [], returns: [], eventArguments: [] };
    let returns = null;
    let descriptionStarted = false;
    // The parameter, return value, event argument or choice the next lines may continue: a line
    // indented deeper than its line, with no empty line or code sample in between, adds to its
    // description.
    let continued = null;
    const continueWith = (entry, line) => {
        continued = line.first ? null : { entry, indent: indentWidth(line.text) };
    };
    // A line of one kind that also carries the attribute of another kind (`paramType="string"
    // returnType="string"`) is read as the first, and the rest of it is not read.
    const readAs = (kind, lineAttributes, trimmed, own) => {
        grammarLines[kind].push(trimmed);
        if (Object.keys(lineAttributes).some((name) => LINE_ATTRIBUTES.has(name) && !own.includes(name))) {
            unparsed.push(trimmed);
        }
    };
    for (const line of unmarked) {
        const trimmed = line.text.trim();
        if (line.afterSample || !trimmed) {
            continued = null;
        }
        if (!trimmed) {
            description.push('');
            continue;
        }
        const { attributes: lineAttributes, rest } = readAttributes(trimmed);
        if ('eventArgument' in lineAttributes) {
            const argument = {
                name: lineAttributes.eventArgument.trim(),
                type: lineAttributes.argType ?? null,
                description: rest,
            };
            eventArguments.push(argument);
            readAs('eventArguments', lineAttributes, trimmed, ['eventArgument', 'argType']);
            continueWith(argument, line);
            continue;
        }
        // `excluded="true"` alone marks a parameter that is not part of the API.
        if ('paramType' in lineAttributes || Object.keys(lineAttributes).join() === 'excluded') {
            const { paramType, optional, excluded, ...other } = lineAttributes;
            const parameter = {
                type: paramType ?? null,
                optional: optional === undefined ? null : optional === 'true',
                excluded: excluded === 'true',
                description: rest.replace(/^-\s+/, ''),
                ...(Object.keys(other).length ? { attributes: other } : {}),
            };
            parameters.push(parameter);
            readAs('parameters', lineAttributes, trimmed, ['paramType']);
            continueWith(parameter, line);
            continue;
        }
        if ('returnType' in lineAttributes || 'returns' in lineAttributes) {
            returns = {
                type: lineAttributes.returnType ?? lineAttributes.type ?? lineAttributes.returns,
                description: rest,
            };
            readAs('returns', lineAttributes, trimmed, ['returnType', 'returns']);
            continueWith(returns, line);
            continue;
        }
        if (Object.keys(lineAttributes).length || LOOKS_LIKE_GRAMMAR.test(trimmed)) {
            // A line that starts with attributes the grammar does not know, or that is meant as
            // grammar but is not written as it (`* returnType="object"`, `returnType=element`).
            unparsed.push(trimmed);
            description.push(trimmed);
            descriptionStarted = true;
            continued = null;
            continue;
        }
        if (continued && indentWidth(line.text) > continued.indent) {
            continued.entry.description = continued.entry.description ?
                `${continued.entry.description}\n${trimmed}` :
                trimmed;
            continue;
        }
        continued = null;
        // value type="string" description
        const choice = /^(\S+)\s+type\s*=\s*"([^"]*)"\s*(.*)$/.exec(trimmed);
        if (choice) {
            const entry = { name: choice[1], type: choice[2], description: choice[3].trim() };
            choices.push(entry);
            continueWith(entry, line);
            continue;
        }
        // string The width can be set in pixels. (under type="string|number")
        const word = /^(\S+)(?:\s+(.*))?$/.exec(trimmed);
        if (typeAlternatives && descriptionStarted && typeAlternatives.has(word[1])) {
            choices.push({ name: word[1], type: null, description: (word[2] ?? '').trim() });
            continue;
        }
        description.push(line.text);
        descriptionStarted = true;
    }

    return {
        markers,
        attributes,
        description: joinLines(description),
        examples,
        choices,
        eventArguments,
        parameters,
        returns,
        unparsed,
        lines: grammarLines,
    };
}

/**
 * Whether a comment is a directive to a linter or a coverage tool (`/* jshint eqnull:true *\/`,
 * `/* global MSApp *\/`), which documents nothing.
 *
 * @param {string} text - The text of the comment.
 * @returns {boolean}
 */
export function isDirective(text) {
    return /^\s*(jshint|jscs:|jslint|eslint|global\s|globals\s|exported\s|istanbul\s|@ts-)/.test(text);
}

/**
 * Whether a comment carries any of the grammar: an attribute, a marker, a structured line.
 *
 * @param {ParsedComment} parsed
 * @returns {boolean}
 */
export function hasGrammar(parsed) {
    return Object.keys(parsed.attributes).length > 0 ||
        Object.values(parsed.markers).some(Boolean) ||
        parsed.parameters.length > 0 || parsed.returns !== null ||
        parsed.eventArguments.length > 0 || parsed.choices.length > 0;
}
