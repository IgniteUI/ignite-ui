// TypeScript typings for Ignite UI for jQuery, generated from the API doc comments.
//
//   node build/typings.mjs [--out <file>] [--version <version>]
//
// The product build runs it and puts the result into both packages; from the command line, after
// `npm run build`, it writes one file (dist/index.d.ts by default) and lists what it could not map.
//
// Input: the JSON model tools/api-extract makes of the unminified modules of the build and of the
// IntelliSense stubs of the data visualization package, which document the Excel library.
// Output: one declaration file without imports or exports, so everything in it is global, as the
// typings have been on DefinitelyTyped (@types/ignite-ui). Existing code names these declarations,
// so their names and shape are part of the public API:
//
//   IgGrid, IgGridColumn         the options of a widget; nested options by their path
//   CellClickEvent               an event handler, and CellClickEventUIParam its `ui` argument.
//                                Widgets that have an event of the same name share the two
//   IgGridMethods                the methods of a widget, from $(…).data("igGrid")
//   JQuery.igGrid(…)             creating the widget, calling its methods, reading and setting options
//   Infragistics.DataSource      the classes of $.ig; Infragistics.excel.Workbook those of $.ig.excel
//   IgniteUIStatic               $.ig itself
//
// What the comments do not cover ($.ig.loader, $.ig.util and the like) is in typings-static.d.ts.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { extract } from '../tools/api-extract/src/extract.mjs';
import { expand, readText, writeText } from './fs-utils.mjs';

const STATIC = fileURLToPath(new URL('./typings-static.d.ts', import.meta.url));

// The words of the comments' types and what they are in TypeScript, in lower case. Any other word
// is a class of the model, a value among alternatives (auto|true|false), or reported.
const TYPES = {
    string: 'string', selector: 'string',
    number: 'number', int: 'number', integer: 'number', double: 'number', float: 'number',
    bool: 'boolean', boolean: 'boolean', true: 'boolean', false: 'boolean',
    object: 'Object', array: 'any[]', function: 'Function', date: 'Date',
    dom: 'Element', element: 'Element', domelement: 'Element',
    $: 'JQuery', jquery: 'JQuery',
    event: 'Object',
    null: 'null', undefined: 'undefined',
    // The position of an item (the getDataItem methods of the charts).
    index: 'number',
    // A jQuery promise. Its interface has another name in each version of the jQuery typings.
    promise: 'any',
};

// What the stubs of the Excel library call the types that are not classes of it.
const STUB_TYPES = {
    Uint8Array: 'Uint8Array', Error: 'Error', File: 'File', Guid: 'any', Type: 'any', T: 'any', TArea: 'any',
    IEnumerable: 'any', IFormatProvider: 'any',
};

// Interfaces of array items are named after the option without its last `s` (columns: IgGridColumn).
// These are not, and code names them as they are.
const PLURAL_ITEMS = new Set([
    'DataSchemaSchemaFields', 'IgDataChartAxes', 'IgDataChartSeries', 'IgDoughnutChartSeries', 'IgGridTooltipsColumnSettings',
    'IgMapSeries', 'IgSliderBookmarks', 'IgUploadFileExtensionIcons',
]);

// Events are named after themselves (cellClick: CellClickEvent), but not where the DOM has an
// interface of that name, or where the event of one widget has always been typed on its own.
const EVENT_NAMES = {
    DragEvent: 'IgDragEvent', ErrorEvent: 'IgErrorEvent', FocusEvent: 'IgFocusEvent', ProgressEvent: 'IgProgressEvent',
};
const OWN_EVENTS = new Set(['igCombo.selectionChanged', 'igSpreadsheet.selectionChanged', 'igTree.selectionChanged']);

// Methods that hide the `option` overloads of the widget's own jQuery function.
const NOT_CALLED_BY_NAME = new Set(['option']);

// Many events name their arguments in the description instead of one line each:
// "Use ui.owner to get a reference to the tile manager."
const DESCRIBED_ARGUMENT = /\b(?:ui|args)\.(\w+)(?: (?:in order )?to (.*))?/g;

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
const RESERVED = new Set(['arguments', 'break', 'case', 'class', 'const', 'default', 'delete', 'do', 'enum', 'export',
    'extends', 'false', 'for', 'function', 'if', 'import', 'in', 'new', 'null', 'return', 'super', 'switch', 'this',
    'true', 'var', 'void', 'with']);

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const indent = (text, by = '    ') => text.replace(/^(?=.)/gm, by);
const propertyName = (name) => (IDENTIFIER.test(name) ? name : JSON.stringify(name));
const unique = (list) => [...new Set(list)];
const note = (map, key, value) => map.set(key, [...(map.get(key) ?? []), value]);

/** A description as the text of a JSDoc comment: whole lines, no links only the API reference resolves. */
function plainText(markdown) {
    return (markdown ?? '')
        .replace(/\[([^\]]*)\]\((?!https?:)[^)]*\)/g, '$1')
        .replace(/\*\//g, '*\\/')
        .split('\n').map((line) => line.trim()).join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

/** A JSDoc comment of paragraphs and tags, or nothing when there is nothing to say. */
function jsDoc(description, tags = []) {
    const text = [capitalize(plainText(description)), tags.filter(Boolean).join('\n')].filter(Boolean).join('\n\n');
    if (!text) {
        return '';
    }
    return `/**\n${text.split('\n').map((line) => (line ? ` * ${line}` : ' *')).join('\n')}\n */\n`;
}

const tag = (name, text) => {
    const line = plainText(text).replace(/\s*\n\s*/g, ' ');
    return line ? `@${name} ${line}` : '';
};

/** Writes the declarations of a model. */
class TypingsWriter {
    constructor(model) {
        this.types = model.types;
        this.byFullName = new Map(model.types.map((type) => [type.fullName, type]));
        this.widgets = model.types.filter((type) => type.kind === 'widget' && type.name.startsWith('ig'));
        this.classes = model.types.filter((type) => type.kind === 'class' && type.namespace);
        // Every global name, with what it stands for, so that two things cannot get the same one.
        this.names = new Map();
        // name => the arguments of every event that shares the name
        this.events = new Map();
        // Words that are not types, with the members that use them. A value is listed when it is the
        // only one among types: it can be a misspelled type.
        this.values = new Map();
        this.unknown = new Map();
        this.output = [];
    }

    claim(name, meaning) {
        const other = this.names.get(name);
        if (other !== undefined) {
            throw new Error(`Typings: the name ${name} stands for both ${other} and ${meaning}.`);
        }
        this.names.set(name, meaning);
    }

    /**
     * The TypeScript types of a type as the comments write it, without repeats.
     *
     * @param {string | null} text - The type: alternatives separated by `|`.
     * @param {object} at
     * @param {string} at.where - The member, for the list of unknown words.
     * @param {string | null} [at.namespace] - Where the class names of stubs are looked up.
     * @param {object[]} [at.choices] - The values the comment of an option lists.
     * @returns {string[]}
     */
    typesOf(text, { where, namespace = null, choices = [] }) {
        const words = (text ?? '').split('|').map((word) => word.trim()).filter(Boolean);
        const typeOf = (word) => this.classOf(word, namespace) ??
            (namespace && Object.hasOwn(STUB_TYPES, word) ? STUB_TYPES[word]
                : Object.hasOwn(TYPES, word.toLowerCase()) ? TYPES[word.toLowerCase()] : undefined);
        // `date type="string"` in the comment of an option: date is a value, not a type.
        const choiceOf = (word) => choices.find((choice) => choice.name === word && choice.type && choice.type !== word);
        const values = words.filter((word) => !choiceOf(word) && typeOf(word) === undefined);
        // `json|xml|array|function`: with several values, the rest are values too.
        if (values.length > 1) {
            return ['string'];
        }
        if (values.length && words.length > 1) {
            note(this.values, values[0], where);
        }
        return unique(words.flatMap((word) => {
            const choice = word.toLowerCase() === 'null' ? undefined : choiceOf(word);
            if (choice) {
                return this.typesOf(choice.type, { where, namespace });
            }
            const type = typeOf(word);
            if (type === undefined && words.length === 1) {
                note(this.unknown, word, where);
                return ['any'];
            }
            return [type ?? 'string'];
        }));
    }

    /** The declaration a class name of a comment or a stub stands for; undefined when it is not a class. */
    classOf(word, namespace) {
        // `WorksheetTableAreaFormatsCollection`1`: the arity of a generic class. `[]`: an array of them.
        const [, name, array] = /^(?:\$\.)?(.+?)(?:`\d+)?(\[\])?$/.exec(word);
        const type = this.byFullName.get(namespace ? `${namespace}.${name}` : name) ?? this.byFullName.get(name);
        if (type?.kind === 'class' && type.namespace && IDENTIFIER.test(type.name)) {
            return `Infragistics.${type.fullName.slice('ig.'.length)}${array ?? ''}`;
        }
        // Classes nothing documents: those of the spreadsheet and the scheduler, the collection
        // interfaces of the Excel library.
        return /^ig\.\w+\.\w+$/.test(name) || /`\d+$/.test(word) ? 'any' : undefined;
    }

    /**
     * One type of several. A value that is read is not typed as null, so that code can use it directly.
     * `alone` says which type becomes any when there is no other: an object whose members code reads.
     */
    union(types, { given = false, alone = {} } = {}) {
        const list = types.filter((type) => type !== 'undefined' && (given || type !== 'null'));
        const [first, ...others] = list.filter((type) => type !== 'null');
        if (first === undefined || list.includes('any') || (!others.length && alone[first] === 'any')) {
            return 'any';
        }
        return list.join(' | ');
    }

    // --- Options ---------------------------------------------------------------------------------

    /** What a nested option is compared by, to find the base widget it is inherited from unchanged. */
    shape(option) {
        return JSON.stringify([option.name, option.type, (option.options ?? []).map((nested) => this.shape(nested))]);
    }

    /**
     * The name of the interface of a nested option. One a widget inherits unchanged is the base
     * widget's, so the columns of igTreeGrid are IgGridColumn too.
     */
    nestedName(owner, parent, option) {
        if (owner && parent === capitalize(owner.name)) {
            for (const base of [...owner.inheritance].reverse().map((name) => this.byFullName.get(name))) {
                const same = base?.kind === owner.kind && base.name.startsWith('ig') &&
                    base.options.find((other) => other.name === option.name && this.shape(other) === this.shape(option));
                if (same) {
                    return this.itemName(capitalize(base.name), option);
                }
            }
        }
        return this.itemName(parent, option);
    }

    itemName(parent, option) {
        const name = parent + capitalize(option.name);
        const isArray = /\barray\b/i.test(option.type ?? '');
        return isArray && name.endsWith('s') && !PLURAL_ITEMS.has(name) ? name.slice(0, -1) : name;
    }

    optionType(option, where, interfaceName) {
        let types;
        if (option.type) {
            types = this.typesOf(option.type, { where, choices: option.choices });
        } else if (option.choices.length) {
            types = unique(option.choices.flatMap((choice) => this.typesOf(choice.type ?? 'any', { where })));
        } else {
            // Nothing says the type: the default value does, when it is a literal.
            types = [/^(?:-?[\d.]+|NaN)$/.test(option.default) ? 'number'
                : /^["']/.test(option.default) ? 'string'
                    : /^(?:true|false)$/.test(option.default) ? 'boolean' : 'any'];
        }
        if (interfaceName) {
            const item = `${interfaceName}[]`;
            types = types.flatMap((type) => (type === 'any[]' ? [item]
                // The comment says object, the default value is an array of objects: either works.
                : type === 'Object' ? (option.elementType ? [interfaceName, item] : [interfaceName]) : [type]));
        }
        return this.union(types, { given: true, alone: { Object: 'any' } });
    }

    /** An options interface and, before it, those of its nested options. */
    writeOptions(name, options, { owner = null, events = [], path: where = name, description = '' } = {}) {
        this.claim(name, `the options ${where}`);
        // The comments of a chart document an option twice: the first one counts.
        const distinct = options.filter((option, index) => options.findIndex((other) => other.name === option.name) === index);
        const members = distinct.map((option) => {
            const nested = option.options?.length ? this.nestedName(owner, name, option) : null;
            if (nested && nested === this.itemName(name, option)) {
                this.writeOptions(nested, option.options, { path: `${where}.${option.name}` });
            }
            const values = option.choices.map((choice) => `"${choice.name}" ${plainText(choice.description).replace(/\s*\n\s*/g, ' ')}`.trim());
            const doc = jsDoc(option.description, [
                values.length ? `Valid values:\n${values.map((value) => `- ${value}`).join('\n')}` : '',
                option.deprecated ? '@deprecated' : '',
            ]);
            const type = this.optionType(option, `${where}.${option.name}`, nested);
            return `${doc}${propertyName(option.name)}?: ${type === 'any' ? type : `${type} | undefined`};`;
        });
        for (const event of events) {
            const doc = jsDoc(event.description, [
                event.cancelable ? 'Return false to cancel it.' : '',
                event.deprecated ? '@deprecated' : '',
            ]);
            members.push(`${doc}${propertyName(event.name)}?: ${this.eventName(owner, event)} | undefined;`);
        }
        // Options can hold more than the comments document: feature options, those of derived widgets.
        members.push('[optionName: string]: any;');
        this.output.push(`${jsDoc(description)}interface ${name} {\n${indent(members.join('\n\n'))}\n}`);
    }

    // --- Events ----------------------------------------------------------------------------------

    eventName(widget, event) {
        const name = `${capitalize(event.name)}Event`;
        return OWN_EVENTS.has(`${widget.name}.${event.name}`) ? capitalize(widget.name) + name : EVENT_NAMES[name] ?? name;
    }

    collectEvent(widget, event) {
        const name = this.eventName(widget, event);
        const members = this.events.get(name) ?? new Map();
        this.events.set(name, members);
        for (const argument of event.arguments) {
            // ui.rowIndex, also written args.rowIndex. ui.owner.grid is a member of ui.owner.
            const [object, member, deeper] = argument.name.split('.');
            if (object === 'evt' || !member || !IDENTIFIER.test(member)) {
                continue;
            }
            const entry = members.get(member) ?? { types: [], description: '' };
            members.set(member, entry);
            entry.types.push(...(deeper ? ['any']
                : argument.type ? this.typesOf(argument.type, { where: `${widget.name}.${event.name} ${argument.name}` }) : ['any']));
            if (!deeper) {
                entry.description ||= argument.description;
            }
        }
        for (const [, member, purpose] of plainText(event.description).matchAll(DESCRIBED_ARGUMENT)) {
            if (!members.has(member)) {
                members.set(member, { types: ['any'], description: purpose ?? '' });
            } else if (!event.arguments.some(({ name: argument }) => argument.split('.')[1] === member)) {
                // Another widget types its own argument of this name; this one can be anything.
                members.get(member).types.push('any');
            }
        }
    }

    writeEvents() {
        for (const [name, members] of [...this.events].sort(([a], [b]) => (a < b ? -1 : 1))) {
            this.claim(name, 'an event');
            this.claim(`${name}UIParam`, 'the arguments of an event');
            const lines = [...members].map(([member, { types, description }]) => {
                const type = this.union(unique(types), { alone: { Object: 'any' } });
                return `${jsDoc(description)}${member}?: ${type === 'any' ? type : `${type} | undefined`};`;
            });
            this.output.push(`interface ${name} {\n    (event: Event, ui: ${name}UIParam): void;\n}`,
                `interface ${name}UIParam {${lines.length ? `\n${indent(lines.join('\n\n'))}\n` : ''}}`);
        }
    }

    // --- Methods ---------------------------------------------------------------------------------

    parameters(signature, at) {
        // Nothing says whether a parameter without a comment is required, and one the comment
        // excludes is not for customers.
        const optional = (parameter) => parameter.optional || parameter.excluded || parameter.documented === false;
        const lastRequired = signature.parameters.findLastIndex((parameter) => !optional(parameter) && !parameter.rest);
        return signature.parameters.map((parameter, index) => {
            const name = RESERVED.has(parameter.name) ? `${parameter.name}_` : parameter.name;
            const where = `${at.where}(${parameter.name})`;
            const type = parameter.type
                ? this.union(this.typesOf(parameter.type, { ...at, where }), { given: true }) : 'any';
            if (parameter.rest) {
                return `...${name}: any[]`;
            }
            // TypeScript wants the optional parameters last; one before a required one takes undefined.
            return !optional(parameter) ? `${name}: ${type}`
                : index > lastRequired ? `${name}?: ${type}` : `${name}: ${type === 'any' ? type : `${type} | undefined`}`;
        });
    }

    returnType(method, signature, at) {
        if (!signature.returns) {
            // Without a comment, nothing says that the method returns nothing.
            return method.documented ? 'void' : 'any';
        }
        const { type, elementType } = signature.returns;
        if (elementType) {
            return `${this.union(this.typesOf(elementType, at))}[]`;
        }
        return type ? this.union(this.typesOf(type, at)) : 'any';
    }

    /** The signatures of a method: its JSDoc, parameters and return type. */
    signatures(owner, method) {
        const at = { where: `${owner.name}.${method.name}`, namespace: owner.origin === 'intellisense' ? owner.namespace : null };
        return method.signatures.map((signature) => ({
            doc: jsDoc(signature.description, [
                ...signature.parameters.map((parameter) => {
                    const text = plainText(parameter.description);
                    return text ? tag('param', `${parameter.name} ${text}`) : '';
                }),
                tag('returns', signature.returns?.description),
                method.deprecated ? '@deprecated' : '',
            ]),
            parameters: this.parameters(signature, at),
            returns: this.returnType(method, signature, { ...at, where: `${at.where} returns` }),
        }));
    }

    // --- Widgets ---------------------------------------------------------------------------------

    writeWidget(widget) {
        const name = capitalize(widget.name);
        widget.events.forEach((event) => this.collectEvent(widget, event));
        this.writeOptions(name, widget.options, { owner: widget, events: widget.events, description: widget.description });

        this.claim(`${name}Methods`, `the methods of ${widget.name}`);
        const methods = widget.methods.filter((method) => IDENTIFIER.test(method.name))
            .map((method) => ({ method, signatures: this.signatures(widget, method) }));
        const members = methods.flatMap(({ method, signatures }) => signatures.map(({ doc, parameters, returns }) =>
            `${doc}${method.name}(${parameters.join(', ')}): ${returns};`));
        this.output.push(`interface ${name}Methods {${members.length ? `\n${indent(members.join('\n\n'))}\n` : ''}}`);

        const calls = methods.filter(({ method }) => !NOT_CALLED_BY_NAME.has(method.name))
            .flatMap(({ method, signatures }) => signatures.map(({ parameters, returns }) =>
                `${widget.name}(${[`methodName: "${method.name}"`, ...parameters].join(', ')}): ${returns};`));
        this.output.push(`interface JQuery {\n${indent([
            `data(propertyName: "${widget.name}"): ${name}Methods;`,
            ...calls,
            // Options by name. IgOptionName lists the documented ones, for completion and their types;
            // the overloads with a plain string take any other.
            `${widget.name}<K extends IgOptionName<${name}>>(optionLiteral: "option", optionName: K): IgOptionValue<${name}, K>;`,
            `${widget.name}<K extends IgOptionName<${name}>>(optionLiteral: "option", optionName: K, optionValue: ${name}[K]): JQuery;`,
            `${widget.name}(options?: ${name}): JQuery;`,
            `${widget.name}(optionLiteral: "option", optionName: string): any;`,
            `${widget.name}(optionLiteral: "option", options: ${name}): JQuery;`,
            `${widget.name}(optionLiteral: "option", optionName: string, optionValue: any): JQuery;`,
            `${widget.name}(methodName: string, ...methodParams: any[]): any;`,
        ].join('\n'))}\n}`);
    }

    // --- Classes ---------------------------------------------------------------------------------

    writeClass(type) {
        const members = [];
        const settings = new Map();
        for (const option of type.options) {
            const name = this.itemName(capitalize(type.name), option);
            if (option.options?.length) {
                this.writeOptions(name, option.options, { path: `${type.fullName}.${option.name}` });
                settings.set(option.name, name);
            }
            members.push(`${jsDoc(option.description)}${propertyName(option.name)}: ${settings.get(option.name) ?? this.optionType(option, type.fullName)};`);
        }
        const namespace = type.origin === 'intellisense' ? type.namespace : null;
        const constructors = type.constructors.map((signature) => {
            const doc = jsDoc(signature.description, signature.parameters.map((parameter) => {
                const text = plainText(parameter.description);
                return text ? tag('param', `${parameter.name} ${text}`) : '';
            }));
            // `init: function (options)` without a comment takes the settings object of the class.
            const parameters = signature.documented === false
                ? signature.parameters.map(({ name }) => `${name}?: ${settings.get(name) ??
                    (name === 'options' ? settings.get('settings') : undefined) ?? 'any'}`)
                : this.parameters(signature, { where: `new ${type.name}`, namespace });
            return `${doc}constructor(${parameters.join(', ')});`;
        });
        members.unshift(...constructors);
        if (type.origin === 'comments') {
            // $.ig.X = Base.extend({ … }): these classes have it from the base class of them all.
            members.push(`${jsDoc('Makes a class that derives from this one, with the members given. A method that replaces one calls it with this._super.')}` +
                'static extend<C extends new (...args: any[]) => any, T extends object>(this: C, members: T & ThisType<any>): IgExtendedClass<C, T>;');
        }
        for (const property of type.properties.filter(({ name }) => IDENTIFIER.test(name))) {
            const value = property.type ? this.union(this.typesOf(property.type, { where: `${type.name}.${property.name}`, namespace })) : 'any';
            members.push(`${jsDoc(property.description)}${property.static ? 'static ' : ''}${property.name}: ${value};`);
        }
        for (const method of type.methods.filter(({ name }) => IDENTIFIER.test(name))) {
            for (const { doc, parameters, returns } of this.signatures(type, method)) {
                members.push(`${doc}${method.static ? 'static ' : ''}${method.name}(${parameters.join(', ')}): ${returns};`);
            }
        }
        return `${jsDoc(type.description)}class ${type.name} {${members.length ? `\n${indent(members.join('\n\n'))}\n` : ''}}`;
    }

    writeClasses() {
        const namespaces = new Map();
        for (const type of this.classes.filter(({ name }) => IDENTIFIER.test(name))) {
            namespaces.set(type.namespace, [...(namespaces.get(type.namespace) ?? []), type]);
        }
        for (const [namespace, types] of namespaces) {
            // A class can have the name of a global it uses: $.ig.Date hides Date in its namespace.
            const hidden = types.map(({ name }) => name).filter((name) => /^(?:Date|Object|Function|Element|JQuery|Uint8Array)$/.test(name));
            let text = types.map((type) => this.writeClass(type)).join('\n\n');
            for (const name of hidden) {
                text = text.replace(new RegExp(`(?<=(?:[:|] |<))${name}(?=[;,)| [])`, 'g'), `globalThis.${name}`);
            }
            const full = namespace.replace(/^ig\b/, 'Infragistics');
            this.output.push(`declare namespace ${full} {\n${indent(text)}\n}`);
            const members = namespace === 'ig'
                ? types.map(({ name }) => `${name}: typeof Infragistics.${name};`)
                : [`${namespace.slice('ig.'.length)}: typeof ${full};`];
            this.output.push(`interface IgniteUIStatic {\n${indent(members.join('\n'))}\n}`);
        }
    }

    write() {
        this.widgets.forEach((widget) => this.writeWidget(widget));
        this.writeEvents();
        this.writeClasses();
        return this.output.join('\n\n');
    }
}

/**
 * Generates the typings.
 *
 * @param {object} options
 * @param {string[]} options.inputs - Folders or files of unminified modules, and IntelliSense stubs.
 * @param {string} options.version - The product version, for the first line of the file.
 * @returns {{ text: string, widgets: number, classes: number, values: Map<string, string[]>,
 *     unknown: Map<string, string[]> }} The declaration file, and the words the comments use as a type
 *     that are not one: single values among types, and the others, typed as any. With the members that
 *     use them.
 */
export function createTypings({ inputs, version }) {
    const writer = new TypingsWriter(extract(inputs, { productVersion: version }));
    if (!writer.widgets.length) {
        throw new Error(`Typings: no documented widget in ${inputs.join(', ')}. They need the unminified modules.`);
    }
    const declarations = writer.write();
    const header = `// TypeScript typings for Ignite UI for jQuery ${version}\n` +
        '// Generated from the API documentation in the sources; do not edit.';
    return {
        text: `${header}\n\n${readText(STATIC).trim()}\n\n${declarations}\n`,
        widgets: writer.widgets.length,
        classes: writer.classes.length,
        values: writer.values,
        unknown: writer.unknown,
    };
}

/** What the typings of the product are made from: the debug modules of a build, and the stubs. */
export function typingsInputs({ debug, xplat }) {
    return [`${debug}js`, ...expand('Debug/js/modules/*.intellisense.js', { cwd: xplat }).map((file) => xplat + file)];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
    const { values: args } = parseArgs({
        options: { out: { type: 'string', default: './dist/index.d.ts' }, version: { type: 'string', default: '0.0.1' } },
    });
    const { text, widgets, classes, values, unknown } = createTypings({
        inputs: typingsInputs({ debug: './dist/RELEASE/debug/', xplat: './node_modules/@infragistics/ignite-ui-xplatform/' }),
        version: args.version,
    });
    writeText(args.out, text);
    console.log(`${args.out}: ${widgets} widgets, ${classes} classes, ${(text.length / 1e6).toFixed(1)} MB`);
    for (const [title, words] of [['Not a type, so any', unknown], ['Taken as a value', values]]) {
        console.log(`\n${title}:`);
        for (const [word, members] of [...words].sort(([, a], [, b]) => b.length - a.length)) {
            console.log(`  ${word} (${members.length}: ${members.slice(0, 2).join(', ')}${members.length > 2 ? ', …' : ''})`);
        }
    }
}
