// The IntelliSense stub format of the classes the cross-platform build generates (the Excel
// library, documents core):
//
//   intellisense.annotate(jQuery.ig.excel.Workbook, function () {
//       /// <signature>
//       ///   <summary>Creates a new instance of the Workbook class.</summary>
//       ///   <param name='format' type='WorkbookFormat' >The file format.</param>
//       /// </signature>
//   });
//   intellisense.annotate(jQuery.ig.excel.Workbook, { ...static members... });
//   intellisense.annotate(jQuery.ig.excel.Workbook.prototype, { ...instance members... });
//
// A function member carries `/// <signature>` blocks in its body, one per overload; a field is
// described by a `/// <field>` comment before it. The first call either holds a plain
// `/// <summary>` (the description of a class with no public constructor) or the constructor's
// signatures. No namespace is assumed: whatever `jQuery.ig.<namespace>.<Type>` a stub annotates
// becomes a class.
import { commentsBetween, dottedName, propertiesWithComments, walk } from './javascript.mjs';

const ENTITIES = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };

function decode(text) {
    return text.replace(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-f]+);/gi, (entity, name) => {
        if (name[0] === '#') {
            return String.fromCodePoint(name[1].toLowerCase() === 'x' ?
                parseInt(name.slice(2), 16) :
                parseInt(name.slice(1), 10));
        }
        return ENTITIES[name.toLowerCase()];
    });
}

function normalizeText(text) {
    return decode(text).replace(/\s+/g, ' ').trim();
}

/**
 * Parses the XML of `///` comments into elements. The documentation is a flat, well-known set of
 * elements (signature, summary, param, returns, field), so a small tokenizer is enough.
 *
 * @param {string} xml
 * @returns {{ name: string, attributes: Record<string, string>, text: string, children: object[] }[]}
 */
export function parseDocXml(xml) {
    const root = { name: '#root', attributes: {}, text: '', children: [] };
    const stack = [root];
    const tag = /<(\/?)([A-Za-z][\w.-]*)((?:\s+[\w:-]+\s*=\s*(?:'[^']*'|"[^"]*"))*)\s*(\/?)>|([^<]+)|(<)/g;
    let match;
    while ((match = tag.exec(xml)) !== null) {
        const [, closing, name, attributeText, selfClosing, text, stray] = match;
        const current = stack.at(-1);
        if (text !== undefined || stray !== undefined) {
            current.text += text ?? stray;
            continue;
        }
        if (closing) {
            const index = stack.findLastIndex((element) => element.name === name);
            if (index > 0) {
                stack.length = index;
            }
            continue;
        }
        const attributes = {};
        for (const attribute of attributeText.matchAll(/([\w:-]+)\s*=\s*(?:'([^']*)'|"([^"]*)")/g)) {
            attributes[attribute[1]] = decode(attribute[2] ?? attribute[3]);
        }
        const element = { name, attributes, text: '', children: [] };
        current.children.push(element);
        if (!selfClosing) {
            stack.push(element);
        }
    }
    return root.children;
}

/** The XML of the `///` comments in a range, one comment per line. */
function docXml(script, from, to) {
    return commentsBetween(script, from, to, 'Line')
        .filter((comment) => comment.value.startsWith('/'))
        .map((comment) => comment.value.slice(1))
        .join('\n');
}

function typeAttributes(attributes) {
    const result = {};
    if (attributes.integer === 'true') {
        result.integer = true;
    }
    if (attributes.elementType) {
        result.elementType = attributes.elementType;
    }
    return result;
}

function readSignature(element) {
    const summary = element.children.find((child) => child.name === 'summary');
    const returns = element.children.find((child) => child.name === 'returns');
    return {
        description: summary ? normalizeText(summary.text) : '',
        examples: [],
        parameters: element.children.filter((child) => child.name === 'param').map((param) => ({
            name: param.attributes.name ?? '',
            type: param.attributes.type ?? null,
            optional: param.attributes.optional === undefined ? null : param.attributes.optional === 'true',
            ...(param.attributes.parameterArray === 'true' ? { rest: true } : {}),
            ...typeAttributes(param.attributes),
            description: normalizeText(param.text),
            documented: true,
        })),
        returns: returns ? {
            type: returns.attributes.type ?? null,
            ...typeAttributes(returns.attributes),
            description: normalizeText(returns.text),
        } : null,
    };
}

/**
 * The signatures of a documented function: its `<signature>` elements, or the function's own
 * summary, parameters and return value when it has none.
 */
function readSignatures(elements) {
    const signatures = elements.filter((element) => element.name === 'signature');
    if (signatures.length) {
        return signatures.map(readSignature);
    }
    if (elements.some((element) => ['summary', 'param', 'returns'].includes(element.name))) {
        return [readSignature({ children: elements })];
    }
    return [];
}

const CONSTRUCTOR_SUMMARY = /^(Creates|Initializes) a new instance\b/i;

/**
 * Reads the classes annotated in a stub file.
 *
 * @param {import('./javascript.mjs').ParsedScript} script
 * @param {string} file
 * @param {(diagnostic: object) => void} report
 * @returns {object[]} One definition per annotated class, in the order of first annotation.
 */
export function readIntellisense(script, file, report) {
    const classes = new Map();
    const classFor = (fullName, node) => {
        let definition = classes.get(fullName);
        if (!definition) {
            definition = {
                kind: 'class',
                origin: 'intellisense',
                fullName,
                base: null,
                file,
                line: script.lineOf(node.start),
                description: '',
                examples: [],
                constructors: [],
                properties: [],
                methods: [],
            };
            classes.set(fullName, definition);
        }
        return definition;
    };

    walk(script.ast, (node) => {
        if (node.type !== 'CallExpression' || dottedName(node.callee) !== 'intellisense.annotate') {
            return;
        }
        const [targetNode, body] = node.arguments;
        const target = dottedName(targetNode);
        if (!target || !body) {
            return;
        }
        const parts = target.split('.');
        if (parts[0] === 'jQuery' || parts[0] === '$') {
            parts.shift();
        }
        const isPrototype = parts.at(-1) === 'prototype';
        if (isPrototype) {
            parts.pop();
        }
        const fullName = parts.join('.');
        const definition = classFor(fullName, node);

        if (body.type === 'FunctionExpression') {
            // The type itself: its description, or its constructors.
            const elements = parseDocXml(docXml(script, body.body.start, body.body.end));
            const summary = elements.find((element) => element.name === 'summary');
            const signatures = readSignatures(elements);
            if (summary && !elements.some((element) => element.name === 'signature')) {
                definition.description = normalizeText(summary.text);
            } else {
                definition.constructors.push(...signatures);
                const first = signatures[0]?.description;
                if (first && !definition.description && !CONSTRUCTOR_SUMMARY.test(first)) {
                    definition.description = first;
                }
            }
            return;
        }
        if (body.type !== 'ObjectExpression') {
            report({ code: 'stub-body', file, line: script.lineOf(node.start),
                message: `${target}: the annotation is not a function or an object literal.` });
            return;
        }

        let previousEnd = body.start + 1;
        for (const { property, name } of propertiesWithComments(script, body)) {
            const value = property.value;
            const location = { file, line: script.lineOf(property.start) };
            if (name === null) {
                previousEnd = property.end;
                continue;
            }
            if (value.type === 'FunctionExpression') {
                const elements = parseDocXml(docXml(script, value.body.start, value.body.end));
                definition.methods.push({
                    name,
                    static: !isPrototype,
                    signatures: readSignatures(elements),
                    deprecated: false,
                    documented: elements.length > 0,
                    ...location,
                });
            } else {
                const elements = parseDocXml(docXml(script, previousEnd, property.start));
                const field = elements.findLast((element) => element.name === 'field');
                definition.properties.push({
                    name,
                    static: !isPrototype,
                    type: field?.attributes.type ?? null,
                    ...(field ? typeAttributes(field.attributes) : {}),
                    description: field ? normalizeText(field.text) : '',
                    deprecated: false,
                    documented: Boolean(field),
                    ...location,
                });
            }
            previousEnd = property.end;
        }
    });

    for (const definition of classes.values()) {
        const shortName = definition.fullName.split('.').at(-1);
        // An enumeration: static fields of its own type and nothing else.
        definition.enum = definition.properties.length > 0 && definition.methods.length === 0 &&
            definition.properties.every((property) => property.static && property.type === shortName);
        if (definition.enum) {
            // Its one signature is the enumeration's description, not a constructor.
            definition.constructors = [];
        }
    }
    return [...classes.values()];
}
