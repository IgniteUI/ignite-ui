// Parsing a script with acorn, and the AST and comment helpers the readers share.
import * as acorn from 'acorn';
import { isDirective } from './comment.mjs';

/**
 * @typedef {object} ParsedScript
 * @property {string} text - The source.
 * @property {acorn.Node} ast
 * @property {acorn.Comment[]} comments - In source order, without the directives to linters
 *   (`/* jshint ... *\/`), which document nothing.
 * @property {(offset: number) => number} lineOf - The 1-based line of an offset.
 */

/**
 * Parses a script. The modules are UMD scripts, so they are parsed as scripts first and as
 * modules when that fails.
 *
 * @param {string} text
 * @returns {ParsedScript}
 */
export function parseScript(text) {
    const source = text.replace(/^\uFEFF/, '');
    let error;
    for (const sourceType of ['script', 'module']) {
        const comments = [];
        try {
            const ast = acorn.parse(source, {
                ecmaVersion: 'latest',
                sourceType,
                allowReturnOutsideFunction: true,
                allowHashBang: true,
                onComment: comments,
            });
            return {
                text: source,
                ast,
                comments: comments.filter((comment) => comment.type !== 'Block' || !isDirective(comment.value)),
                lineOf: lineIndex(source),
            };
        } catch (e) {
            error ??= e;
        }
    }
    throw error;
}

function lineIndex(text) {
    const starts = [0];
    for (let i = 0; i < text.length; i++) {
        if (text.charCodeAt(i) === 10) {
            starts.push(i + 1);
        }
    }
    return (offset) => {
        let low = 0;
        let high = starts.length - 1;
        while (low < high) {
            const middle = (low + high + 1) >> 1;
            if (starts[middle] <= offset) {
                low = middle;
            } else {
                high = middle - 1;
            }
        }
        return low + 1;
    };
}

/**
 * Visits every node of a tree, parents before children.
 *
 * @param {acorn.Node} node
 * @param {(node: acorn.Node, ancestors: acorn.Node[]) => void} visit - `ancestors` lists the
 *   node's ancestors, the root first. It is reused between calls: copy what you keep.
 * @param {acorn.Node[]} [ancestors]
 */
export function walk(node, visit, ancestors = []) {
    visit(node, ancestors);
    ancestors.push(node);
    for (const key of Object.keys(node)) {
        if (key === 'type' || key === 'start' || key === 'end') {
            continue;
        }
        const value = node[key];
        if (Array.isArray(value)) {
            for (const child of value) {
                if (child && typeof child.type === 'string') {
                    walk(child, visit, ancestors);
                }
            }
        } else if (value && typeof value.type === 'string') {
            walk(value, visit, ancestors);
        }
    }
    ancestors.pop();
}

/**
 * The dotted name of a member expression made of identifiers: `$.ui.igWidget`, `jQuery.ig.excel.Workbook`.
 *
 * @param {acorn.Node} node
 * @returns {string | null}
 */
export function dottedName(node) {
    if (!node) {
        return null;
    }
    if (node.type === 'Identifier') {
        return node.name;
    }
    if (node.type === 'ThisExpression') {
        return 'this';
    }
    if (node.type === 'MemberExpression' && !node.computed) {
        const object = dottedName(node.object);
        return object === null ? null : `${object}.${node.property.name}`;
    }
    if (node.type === 'MemberExpression' && node.property.type === 'Literal') {
        const object = dottedName(node.object);
        return object === null ? null : `${object}.${node.property.value}`;
    }
    return null;
}

/**
 * The name of a property key: an identifier, a string or a number.
 *
 * @param {acorn.Node} property
 * @returns {string | null}
 */
export function propertyName(property) {
    if (property.type !== 'Property' || property.computed) {
        return null;
    }
    const key = property.key;
    if (key.type === 'Identifier') {
        return key.name;
    }
    if (key.type === 'Literal') {
        return String(key.value);
    }
    return null;
}

/**
 * The block comments between two offsets.
 *
 * @param {ParsedScript} script
 * @param {number} from
 * @param {number} to
 * @returns {acorn.Comment[]}
 */
export function blockCommentsBetween(script, from, to) {
    return commentsBetween(script, from, to, 'Block');
}

/**
 * The comments between two offsets.
 *
 * @param {ParsedScript} script
 * @param {number} from
 * @param {number} to
 * @param {'Block' | 'Line' | null} [type] - Only comments of this type.
 * @returns {acorn.Comment[]}
 */
export function commentsBetween(script, from, to, type = null) {
    const { comments } = script;
    // The first comment that starts at or after `from`.
    let low = 0;
    let high = comments.length;
    while (low < high) {
        const middle = (low + high) >> 1;
        if (comments[middle].start < from) {
            low = middle + 1;
        } else {
            high = middle;
        }
    }
    const result = [];
    for (let i = low; i < comments.length && comments[i].end <= to; i++) {
        if (!type || comments[i].type === type) {
            result.push(comments[i]);
        }
    }
    return result;
}

/**
 * The properties of an object literal, each with the block comments between it and the property
 * (or opening brace) before it.
 *
 * @param {ParsedScript} script
 * @param {acorn.Node} object - An ObjectExpression.
 * @returns {{ property: acorn.Node, name: string | null, comments: acorn.Comment[] }[]}
 */
export function propertiesWithComments(script, object) {
    const result = [];
    let previousEnd = object.start + 1;
    for (const property of object.properties) {
        result.push({
            property,
            name: propertyName(property),
            comments: blockCommentsBetween(script, previousEnd, property.start),
        });
        previousEnd = property.end;
    }
    return result;
}

/**
 * The block comments inside an object literal after its last property.
 *
 * @param {ParsedScript} script
 * @param {acorn.Node} object
 * @returns {acorn.Comment[]}
 */
export function trailingComments(script, object) {
    const last = object.properties.at(-1);
    return blockCommentsBetween(script, last ? last.end : object.start + 1, object.end);
}

/**
 * The source text of a node.
 *
 * @param {ParsedScript} script
 * @param {acorn.Node} node
 * @returns {string}
 */
export function sourceOf(script, node) {
    return script.text.slice(node.start, node.end);
}
