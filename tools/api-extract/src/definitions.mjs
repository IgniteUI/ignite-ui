// Finds the documented definitions of a script: widgets (`$.widget("ui.igGrid", $.ui.igWidget, {...})`),
// classes (`$.ig.DataSource = $.ig.DataSource || Class.extend({...})`) and plugins
// (`$.extend($.ig, { /* pluginName="loader" */ loader: function () {...} })`), with their members
// as the comment grammar describes them.
import { parseComment } from './comment.mjs';
import {
    blockCommentsBetween,
    dottedName,
    propertiesWithComments,
    sourceOf,
    trailingComments,
    walk,
} from './javascript.mjs';

const JQUERY = new Set(['$', 'jQuery']);

/**
 * A name without its jQuery prefix: `$.ui.igWidget` -> `ui.igWidget`, `jQuery.ig.DataSource` -> `ig.DataSource`.
 *
 * @param {string | null} name
 * @returns {string | null}
 */
function withoutJQuery(name) {
    if (!name) {
        return name;
    }
    const [first, ...rest] = name.split('.');
    return JQUERY.has(first) && rest.length ? rest.join('.') : name;
}

function isFunction(node) {
    return node && (node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression');
}

/**
 * The value of a string literal, or of string literals joined with `+`, as long lists of
 * classes are written over several lines.
 *
 * @param {import('acorn').Node} node
 * @returns {string | null} Null for anything else.
 */
function stringValue(node) {
    if (node.type === 'Literal' && typeof node.value === 'string') {
        return node.value;
    }
    if (node.type === 'BinaryExpression' && node.operator === '+') {
        const left = stringValue(node.left);
        const right = left === null ? null : stringValue(node.right);
        return right === null ? null : left + right;
    }
    return null;
}

/**
 * What `optional="true|false"` in the comment of an option says: the OLAP data sources and the
 * pivot widgets mark the settings that must be given with `optional="false"`.
 *
 * @param {import('./comment.mjs').ParsedComment | null} parsed
 * @returns {boolean | null} Null when the comment does not say.
 */
function optionalOf(parsed) {
    const value = parsed?.attributes.optional;
    return value === undefined ? null : value === 'true';
}

// The attributes the first line of a comment can carry: the type of an option and whether it has
// to be given, whether an event can be cancelled, the widget a feature plugs into and the name of
// a plugin. Any other is not read. `cancel` is read for events only, but accepted anywhere: the
// items of igRadialMenu document their handlers as options, with it.
const HEAD_ATTRIBUTES = new Set(['type', 'optional', 'cancel', 'parentWidgetName', 'pluginName']);

/**
 * The parameter names of a function.
 *
 * @param {import('acorn').Node} fn
 * @returns {string[]}
 */
function parameterNames(fn) {
    return fn.params.map((param) => {
        if (param.type === 'Identifier') {
            return param.name;
        }
        if (param.type === 'AssignmentPattern' && param.left.type === 'Identifier') {
            return param.left.name;
        }
        if (param.type === 'RestElement' && param.argument.type === 'Identifier') {
            return `...${param.argument.name}`;
        }
        return null;
    });
}

/**
 * Reads the definitions of a parsed script.
 *
 * @param {import('./javascript.mjs').ParsedScript} script
 * @param {string} file - The file name, relative to the input folder, for the source locations.
 * @param {(diagnostic: object) => void} report
 * @returns {object[]} The definitions, in source order.
 */
export function readDefinitions(script, file, report) {
    const reader = new DefinitionReader(script, file, report);
    walk(script.ast, (node, ancestors) => reader.visit(node, ancestors));
    return reader.definitions;
}

class DefinitionReader {
    constructor(script, file, report) {
        this.script = script;
        this.file = file;
        this.report = report;
        this.definitions = [];
        // The comments whose unread lines were reported, by their offset.
        this.reported = new Set();
    }

    location(node) {
        return { file: this.file, line: this.script.lineOf(node.start) };
    }

    diagnostic(code, node, message, extra = {}) {
        this.report({ code, ...this.location(node), message, ...extra });
    }

    /**
     * Parses the comment that documents something, and reports the lines of it that look like the
     * grammar but were not read, once per comment, whatever it documents.
     *
     * @param {import('acorn').Comment | undefined} comment
     * @param {import('acorn').Node} node - The member or definition, for the location.
     * @param {{ kind: string, name: string, owner?: string }} member - What the comment documents;
     *   see reportUnparsed.
     */
    documentation(comment, node, member) {
        const parsed = comment ? parseComment(comment.value) : null;
        this.reportUnparsed(comment, parsed, node, member);
        return parsed;
    }

    /**
     * Reports the lines of a parsed comment that look like the grammar but were not read: those
     * the grammar does not know, and those of a kind the member does not have (a paramType line
     * in the comment of an option, an eventArgument line in the comment of a method). The same
     * goes for the attributes of the first line: one the grammar does not have (`deprecated="true"`,
     * a misspelt `typle="number"`) is not read. Once per comment.
     *
     * @param {import('acorn').Comment | undefined} comment
     * @param {import('./comment.mjs').ParsedComment | null} parsed
     * @param {import('acorn').Node} node - The member or definition, for the location.
     * @param {{ kind: 'widget' | 'class' | 'option' | 'event' | 'css' | 'method', name: string,
     *   owner?: string }} member - What the comment documents.
     */
    reportUnparsed(comment, parsed, node, { kind, name, owner }) {
        if (!comment || !parsed || this.reported.has(comment.start)) {
            return;
        }
        const unread = [...new Set([
            ...Object.entries(parsed.attributes)
                .filter(([attribute]) => !HEAD_ATTRIBUTES.has(attribute))
                .map(([attribute, value]) => `${attribute}="${value}"`),
            ...parsed.unparsed,
            ...(kind === 'method' ? [] : [...parsed.lines.parameters, ...parsed.lines.returns]),
            ...(kind === 'event' ? [] : parsed.lines.eventArguments),
        ])];
        if (unread.length) {
            this.reported.add(comment.start);
            const label = kind === 'css' ? 'theming class' : kind;
            this.diagnostic('unparsed-line', node, `${owner ? `${owner} ` : ''}${label} ${name}: ${unread.join(' | ')}`);
        }
    }

    visit(node, ancestors) {
        if (node.type === 'CallExpression') {
            const callee = dottedName(node.callee);
            if (callee === '$.widget' || callee === 'jQuery.widget') {
                this.readWidget(node, ancestors);
            } else if (callee === '$.extend' || callee === 'jQuery.extend') {
                this.readPlugin(node, ancestors);
            } else if (callee === '$.ig.util.defType' || callee === 'jQuery.ig.util.defType') {
                this.readRuntimeType(node);
            }
        } else if (node.type === 'AssignmentExpression' && node.operator === '=') {
            this.readClass(node, ancestors);
        }
    }

    /**
     * Whether a definition is made inside a function of the module, such as a dialog widget a
     * method defines on demand. The function that wraps the whole module (the UMD factory) does
     * not count.
     */
    isNested(ancestors) {
        return ancestors.filter((node) => /Function/.test(node.type)).length > 1;
    }

    /**
     * The block comment right before the statement that holds a node. Only whitespace may separate
     * them, or a `"use strict"` directive: many modules start with the description of their
     * widget, then the directive, then the widget.
     */
    commentBefore(node, ancestors) {
        const statement = [...ancestors].reverse().find((ancestor) => /Statement$|Declaration$/.test(ancestor.type)) ?? node;
        const comments = blockCommentsBetween(this.script, 0, statement.start);
        const comment = comments.at(-1);
        if (!comment) {
            return null;
        }
        const between = this.script.text.slice(comment.end, statement.start).replace(/^\s*(["'])use strict\1\s*;?/, '');
        return between.trim() ? null : comment;
    }

    readWidget(call, ancestors) {
        const [nameNode, ...rest] = call.arguments;
        if (!nameNode || nameNode.type !== 'Literal' || typeof nameNode.value !== 'string') {
            return;
        }
        const prototype = rest.at(-1);
        const baseNode = rest.length > 1 ? rest[0] : null;
        if (!prototype || prototype.type !== 'ObjectExpression') {
            this.diagnostic('widget-prototype', call,
                `${nameNode.value}: the prototype is not an object literal, so it is not read.`);
            return;
        }
        const parsed = this.documentation(this.commentBefore(call, ancestors), call,
            { kind: 'widget', name: nameNode.value });
        const definition = {
            kind: 'widget',
            fullName: nameNode.value,
            base: baseNode ? withoutJQuery(dottedName(baseNode)) ?? sourceOf(this.script, baseNode) : null,
            ...this.location(call),
            nested: this.isNested(ancestors),
            ...this.readPrototype(prototype, { fullName: nameNode.value }),
        };
        if (parsed) {
            definition.description = parsed.description;
            definition.examples = parsed.examples;
            definition.deprecated = parsed.markers.deprecated;
        }
        this.definitions.push(definition);
    }

    /**
     * The generated code of the cross-platform build declares each type with its base:
     * `$.ig.util.defType('excel.Worksheet', 'excel.Sheet', {...})`. The IntelliSense stubs do
     * not say what a class derives from, so this is where the stub classes get their base.
     */
    readRuntimeType(call) {
        const [nameNode, baseNode] = call.arguments;
        if (nameNode?.type !== 'Literal' || typeof nameNode.value !== 'string' ||
            baseNode?.type !== 'Literal' || typeof baseNode.value !== 'string') {
            return;
        }
        this.definitions.push({
            kind: 'runtime-type',
            fullName: `ig.${nameNode.value}`,
            base: baseNode.value === 'Object' ? null : `ig.${baseNode.value}`,
            ...this.location(call),
        });
    }

    readClass(assignment, ancestors) {
        const target = dottedName(assignment.left);
        if (!target) {
            return;
        }
        const fullName = withoutJQuery(target);
        if (!/^ig\.[\w$]+$/.test(fullName)) {
            return;
        }
        // $.ig.X = $.ig.X || Base.extend({...})
        let right = assignment.right;
        if (right.type === 'LogicalExpression' && right.operator === '||') {
            right = right.right;
        }
        if (right.type !== 'CallExpression' || right.callee.type !== 'MemberExpression' ||
            dottedName(right.callee)?.split('.').at(-1) !== 'extend') {
            return;
        }
        const baseName = dottedName(right.callee.object);
        if (!baseName || JQUERY.has(baseName)) {
            return;
        }
        const prototype = right.arguments.find((arg) => arg.type === 'ObjectExpression');
        if (!prototype) {
            return;
        }
        const read = this.readPrototype(prototype, { fullName, isClass: true });
        this.definitions.push({
            kind: 'class',
            fullName,
            base: baseName === 'Class' ? null : withoutJQuery(baseName),
            ...this.location(assignment),
            nested: this.isNested(ancestors),
            ...read,
        });
    }

    readPlugin(call, ancestors) {
        const object = call.arguments.find((arg) => arg.type === 'ObjectExpression');
        if (!object) {
            return;
        }
        let pluginName = null;
        let pluginComment = null;
        for (const comment of blockCommentsBetween(this.script, object.start, object.end)) {
            if (!comment.value.includes('pluginName')) {
                continue;
            }
            const parsed = parseComment(comment.value);
            if (parsed.attributes.pluginName) {
                // Only a comment of this object, not of one nested in it.
                const owner = propertiesWithComments(this.script, object)
                    .find((entry) => entry.comments.includes(comment));
                if (owner || trailingComments(this.script, object).includes(comment)) {
                    pluginName = parsed.attributes.pluginName;
                    pluginComment = comment;
                    break;
                }
            }
        }
        if (!pluginName) {
            return;
        }
        const read = this.readPrototype(object, {
            fullName: pluginName,
            isClass: true,
            skipComment: pluginComment,
        });
        this.definitions.push({
            kind: 'class',
            plugin: true,
            fullName: pluginName,
            base: null,
            ...this.location(call),
            nested: this.isNested(ancestors),
            ...read,
        });
    }

    /**
     * Reads the members of a widget prototype or a class body.
     */
    readPrototype(object, { fullName, isClass = false, skipComment = null }) {
        const result = {
            options: [],
            events: [],
            methods: [],
            css: [],
            hidden: [],
            attributes: {},
        };
        const entries = propertiesWithComments(this.script, object);
        // Attributes such as parentWidgetName, in any comment directly inside the object.
        for (const comment of [...entries.flatMap((entry) => entry.comments), ...trailingComments(this.script, object)]) {
            if (!/parentWidgetName|pluginName/.test(comment.value)) {
                continue;
            }
            const { attributes } = parseComment(comment.value);
            for (const name of ['parentWidgetName', 'pluginName']) {
                if (attributes[name]) {
                    result.attributes[name] = attributes[name];
                }
            }
        }
        const used = new Set(skipComment ? [skipComment] : []);
        if (isClass) {
            // The class description: the first comment in the body that is not about a member. A
            // comment of attributes only (pluginName) or with a marker is not a description, and
            // one with attributes (`type="object"`) documents the member after it.
            const first = entries[0];
            const candidates = first ? first.comments : trailingComments(this.script, object);
            for (const comment of candidates) {
                if (used.has(comment)) {
                    continue;
                }
                const parsed = parseComment(comment.value);
                if (!parsed.description || this.hiddenReason(parsed) || Object.keys(parsed.attributes).length) {
                    continue;
                }
                this.reportUnparsed(comment, parsed, object, { kind: 'class', name: fullName });
                result.description = parsed.description;
                result.examples = parsed.examples;
                result.deprecated = parsed.markers.deprecated;
                used.add(comment);
                break;
            }
        }
        for (const { property, name, comments: all } of entries) {
            if (!name) {
                continue;
            }
            // The comment used as the class description is not the member's.
            const comments = all.filter((comment) => !used.has(comment));
            const value = property.value;
            if (!isClass && name === 'options' && value.type === 'ObjectExpression') {
                result.options = this.readOptions(value, '', result.hidden, fullName);
            } else if (isClass && value.type === 'ObjectExpression' && name !== 'events' && name !== 'css' &&
                this.hasDocumentedProperty(value)) {
                // A class documents its settings in objects such as `settings`, `options` or
                // `callbacks`; each is an option with nested options, as the old reference showed them.
                const parsed = this.documentation(comments.at(-1), property, { kind: 'option', owner: fullName, name });
                result.options.push({
                    name,
                    type: parsed?.attributes.type ?? 'object',
                    optional: optionalOf(parsed),
                    default: '{}',
                    description: parsed?.description ?? '',
                    examples: parsed?.examples ?? [],
                    choices: parsed?.choices ?? [],
                    deprecated: parsed?.markers.deprecated ?? false,
                    documented: parsed !== null,
                    ...this.location(property),
                    options: this.readOptions(value, `${name}.`, result.hidden, fullName),
                });
            } else if (name === 'events' && value.type === 'ObjectExpression') {
                result.events = this.readEvents(value, result.hidden, fullName);
            } else if (name === 'css' && value.type === 'ObjectExpression') {
                result.css = this.readCss(value, result.hidden, fullName);
            } else if (isFunction(value) || property.method) {
                const method = this.readMethod(name, value, comments, fullName);
                if (!method) {
                    continue;
                }
                if (method.hidden) {
                    result.hidden.push({ kind: 'methods', name, reason: method.hidden });
                } else if (isClass && name === 'init') {
                    result.initializer = method;
                } else if (!name.startsWith('_')) {
                    result.methods.push(method);
                }
            }
        }
        return result;
    }

    /**
     * The nearest block comment before a member, parsed, with its markers.
     */
    memberComment(comments) {
        const comment = comments.at(-1);
        return comment ? parseComment(comment.value) : null;
    }

    hiddenReason(parsed) {
        if (!parsed) {
            return null;
        }
        if (parsed.markers.removed) {
            return 'removed';
        }
        if (parsed.markers.ignored) {
            return 'ignored';
        }
        return null;
    }

    hasDocumentedProperty(object) {
        return propertiesWithComments(this.script, object).some((entry) => entry.comments.length > 0);
    }

    readOptions(object, prefix, hidden, owner) {
        const options = [];
        for (const { property, name, comments } of propertiesWithComments(this.script, object)) {
            if (!name) {
                continue;
            }
            const path = prefix + name;
            const parsed = this.memberComment(comments);
            const reason = this.hiddenReason(parsed);
            if (reason) {
                hidden.push({ kind: 'options', name: path, reason, ...this.location(property) });
                continue;
            }
            this.reportUnparsed(comments.at(-1), parsed, property, { kind: 'option', owner, name: path });
            const value = property.value;
            const option = {
                name,
                type: parsed?.attributes.type ?? null,
                optional: optionalOf(parsed),
                default: sourceOf(this.script, value),
                description: parsed?.description ?? '',
                examples: parsed?.examples ?? [],
                choices: parsed?.choices ?? [],
                deprecated: parsed?.markers.deprecated ?? false,
                documented: parsed !== null,
                ...this.location(property),
            };
            // An option that holds nested options is an object, or an array of objects, also when
            // its comment does not say so (as a class's settings object is).
            if (value.type === 'ObjectExpression' && this.hasDocumentedProperty(value)) {
                option.type ??= 'object';
                option.default = '{}';
                option.options = this.readOptions(value, `${path}.`, hidden, owner);
            } else if (value.type === 'ArrayExpression' && value.elements[0]?.type === 'ObjectExpression' &&
                this.hasDocumentedProperty(value.elements[0])) {
                option.type ??= 'array';
                option.default = '[]';
                option.elementType = 'object';
                option.options = this.readOptions(value.elements[0], `${path}.`, hidden, owner);
            }
            options.push(option);
        }
        return options;
    }

    readEvents(object, hidden, owner) {
        const events = [];
        for (const { property, name, comments } of propertiesWithComments(this.script, object)) {
            if (!name) {
                continue;
            }
            const parsed = this.memberComment(comments);
            const reason = this.hiddenReason(parsed);
            if (reason) {
                hidden.push({ kind: 'events', name, reason, ...this.location(property) });
                continue;
            }
            this.reportUnparsed(comments.at(-1), parsed, property, { kind: 'event', owner, name });
            const cancel = parsed?.attributes.cancel;
            events.push({
                name,
                description: parsed?.description ?? '',
                examples: parsed?.examples ?? [],
                cancelable: cancel === undefined ? null : cancel === 'true',
                arguments: parsed?.eventArguments ?? [],
                deprecated: parsed?.markers.deprecated ?? false,
                documented: parsed !== null,
                ...this.location(property),
            });
        }
        return events;
    }

    readCss(object, hidden, owner) {
        const classes = [];
        for (const { property, name, comments } of propertiesWithComments(this.script, object)) {
            if (!name) {
                continue;
            }
            const parsed = this.memberComment(comments);
            const reason = this.hiddenReason(parsed);
            if (reason) {
                hidden.push({ kind: 'css', name, reason, ...this.location(property) });
                continue;
            }
            this.reportUnparsed(comments.at(-1), parsed, property, { kind: 'css', owner, name });
            classes.push({
                name,
                value: stringValue(property.value) ?? sourceOf(this.script, property.value),
                description: parsed?.description ?? '',
                deprecated: parsed?.markers.deprecated ?? false,
                documented: parsed !== null,
                ...this.location(property),
            });
        }
        return classes;
    }

    readMethod(name, fn, leadingComments, owner) {
        if (!isFunction(fn) || fn.body.type !== 'BlockStatement') {
            return null;
        }
        const body = fn.body;
        const firstStatement = body.body[0];
        const bodyComments = blockCommentsBetween(this.script, body.start + 1,
            firstStatement ? firstStatement.start : body.end);
        const parsed = bodyComments.length ? parseComment(bodyComments[0].value) : null;
        // A marker may also be written before the method.
        const leading = this.memberComment(leadingComments);
        const reason = this.hiddenReason(parsed) ?? this.hiddenReason(leading);
        if (reason) {
            return { hidden: reason };
        }
        const names = parameterNames(fn);
        const documentedParameters = parsed?.parameters ?? [];
        if (documentedParameters.length > names.length) {
            this.diagnostic('extra-parameters', fn,
                `${owner}.${name}: ${documentedParameters.length} paramType lines for ${names.length} parameters.`);
        }
        const count = Math.max(names.length, documentedParameters.length);
        const parameters = [];
        for (let i = 0; i < count; i++) {
            const documented = documentedParameters[i];
            parameters.push({
                name: names[i] ?? `param${i + 1}`,
                type: documented?.type ?? null,
                optional: documented?.optional ?? null,
                ...(documented?.excluded ? { excluded: true } : {}),
                ...(documented?.attributes ? { attributes: documented.attributes } : {}),
                description: documented?.description ?? '',
                documented: Boolean(documented),
            });
        }
        this.reportUnparsed(bodyComments[0], parsed, fn, { kind: 'method', owner, name });
        if (!parsed && leading && (leading.parameters.length || leading.returns)) {
            this.diagnostic('comment-before-method', fn,
                `${owner}.${name}: the documentation is before the method, not inside it, so it is not read.`);
        }
        return {
            name,
            description: parsed?.description ?? '',
            examples: parsed?.examples ?? [],
            parameters,
            returns: parsed?.returns ?? null,
            deprecated: (parsed?.markers.deprecated || leading?.markers.deprecated) ?? false,
            documented: parsed !== null,
            ...this.location(fn),
        };
    }
}
