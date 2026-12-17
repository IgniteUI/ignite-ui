// Turns the definitions read from the files into the model: picks one definition per name,
// decides which are documented, resolves inheritance and replaces the widget name tokens.

const MEMBER_KINDS = ['options', 'events', 'methods', 'css'];

/**
 * Orders names the same way on every machine: ignoring case first, then by code unit, without
 * the locale `localeCompare` would use.
 *
 * @param {string} a
 * @param {string} b
 * @returns {number}
 */
export function compareNames(a, b) {
    const x = a.toLowerCase();
    const y = b.toLowerCase();
    if (x !== y) {
        return x < y ? -1 : 1;
    }
    if (a !== b) {
        return a < b ? -1 : 1;
    }
    return 0;
}

/** The short name of a type, its page name: `ui.igGrid` -> `igGrid`, `ig.excel.Workbook` -> `Workbook`. */
export function shortName(fullName) {
    return fullName.split('.').at(-1);
}

function namespaceOf(fullName) {
    const parts = fullName.split('.');
    return parts.length > 1 ? parts.slice(0, -1).join('.') : null;
}

function countDocumentedOptions(options = []) {
    return options.reduce((sum, option) => sum + (option.documented ? 1 : 0) + countDocumentedOptions(option.options), 0);
}

/** How much of a definition is documented, to choose between two definitions of one name. */
export function documentedCount(definition) {
    const documented = (members = []) => members.filter((member) => member.documented).length;
    return (definition.description ? 1 : 0) +
        countDocumentedOptions(definition.options) +
        documented(definition.events) + documented(definition.methods) + documented(definition.css) +
        documented(definition.properties) + (definition.constructors?.length ?? 0) +
        (definition.initializer?.documented ? 1 : 0);
}

const clone = (value) => structuredClone(value);

/** Marks a member, and the options nested in it, as inherited from a base. */
function inherit(member, baseName) {
    const result = { ...member, inheritedFrom: member.inheritedFrom ?? baseName };
    if (member.options) {
        result.options = member.options.map((option) => inherit(option, baseName));
    }
    return result;
}

/**
 * Merges members a type declares with those of its base. The type's own member wins; one it
 * redeclares without a comment keeps the documentation of the base (an option keeps the type's
 * default). One whose comment has no description, only a code sample, as many overrides of
 * `destroy` have, takes the description of the base, and its return value when it gives none,
 * and keeps its own sample. Nested options are merged the same way, as jQuery UI merges option
 * objects: a widget that redeclares `locale` with new entries still has the base's.
 *
 * @param {object[]} own
 * @param {object[]} inherited - The base's members, already resolved.
 * @param {string} baseName
 * @param {Set<string>} hidden - Names the type hides (`@Ignored@`, `@Removed@`); a nested option
 *   by its path from this level (`columns.key`).
 * @param {boolean} isOptions
 * @returns {object[]}
 */
function mergeMembers(own, inherited, baseName, hidden, isOptions) {
    const ownNames = new Set(own.map((member) => member.name));
    // The hidden paths below a member, relative to it.
    const hiddenBelow = (name) => new Set([...hidden]
        .filter((path) => path.startsWith(`${name}.`))
        .map((path) => path.slice(name.length + 1)));
    return [
        ...own.map((member) => {
            const baseMember = inherited.find((candidate) => candidate.name === member.name);
            if (!baseMember) {
                return member;
            }
            let merged = member;
            if (!member.documented && baseMember.documented) {
                merged = { ...clone(baseMember), inheritedFrom: baseMember.inheritedFrom ?? baseName };
                if (isOptions) {
                    merged.default = member.default;
                }
            } else if (member.documented && !member.description && baseMember.description) {
                merged = { ...member, description: baseMember.description };
                if (member.returns === null && baseMember.returns) {
                    merged.returns = clone(baseMember.returns);
                }
            }
            if (isOptions && (member.options || baseMember.options)) {
                merged = {
                    ...merged,
                    options: mergeMembers(member.options ?? [], baseMember.options ?? [], baseName,
                        hiddenBelow(member.name), true),
                };
            }
            return merged;
        }),
        ...inherited
            // Static members of a stub base belong to its class, not to the derived one.
            .filter((member) => !ownNames.has(member.name) && !hidden.has(member.name) && !member.static)
            .map((member) => inherit(member, baseName)),
    ];
}

/**
 * Resolves a definition against its base, each by its own format: a stub by
 * resolveStubInheritance, a type with comments by resolveInheritance. The result is kept on the
 * definition, so a base is resolved once whichever type asks first.
 *
 * @param {object} definition
 * @param {{ byName: Map<string, object>, runtimeBases: Map<string, string | null>, resolving: Set<string> }} context
 */
function resolve(definition, context) {
    if (definition.resolved) {
        return definition.resolved;
    }
    const { resolving } = context;
    if (resolving.has(definition.fullName)) {
        throw new Error(`Circular inheritance: ${[...resolving, definition.fullName].join(' -> ')}`);
    }
    resolving.add(definition.fullName);
    try {
        definition.resolved = definition.origin === 'intellisense' ?
            resolveStubInheritance(definition, context) :
            resolveInheritance(definition, context);
    } finally {
        resolving.delete(definition.fullName);
    }
    return definition.resolved;
}

/**
 * The definition a stub class inherits from: the nearest of its bases that has a definition. The
 * generated code may put a class without a stub in between (`C` derives from `B`, which has no
 * stub, and `B` from `A`).
 */
function stubBase(definition, { byName, runtimeBases }) {
    const seen = new Set();
    for (let name = definition.base; name && !seen.has(name); name = runtimeBases.get(name)) {
        seen.add(name);
        const base = byName.get(name);
        if (base) {
            return base;
        }
    }
    return undefined;
}

/**
 * Resolves the members of a type with comments against its base: inherited members are added,
 * members the type hides (`@Ignored@`, `@Removed@`) are left out, and a member the type
 * redeclares without a comment keeps the documentation of the base.
 */
function resolveInheritance(definition, context) {
    const base = definition.base ? context.byName.get(definition.base) : undefined;
    const baseResolved = base ? resolve(base, context) : null;

    const resolved = {
        inheritance: definition.base ? [definition.base, ...(baseResolved?.inheritance ?? [])] : [],
        parentWidget: definition.attributes?.parentWidgetName ?? baseResolved?.parentWidget ?? null,
    };
    const baseName = base?.fullName;
    for (const kind of MEMBER_KINDS) {
        const hidden = new Set((definition.hidden ?? [])
            .filter((entry) => entry.kind === kind)
            .map((entry) => entry.name));
        resolved[kind] = mergeMembers(definition[kind] ?? [], baseResolved?.[kind] ?? [], baseName, hidden,
            kind === 'options');
    }
    // A class's `init` is its constructor, inherited as the methods are.
    const initializer = definition.initializer;
    const baseConstructors = baseResolved?.constructors ?? [];
    if (initializer && (initializer.documented || !baseConstructors.length)) {
        const { description, examples, parameters, documented, file, line } = initializer;
        resolved.constructors = [{ description, examples, parameters, returns: null, documented, source: { file, line } }];
    } else {
        resolved.constructors = baseConstructors.map((signature) => ({
            ...signature,
            inheritedFrom: signature.inheritedFrom ?? baseName,
        }));
    }
    return resolved;
}

/**
 * Resolves a stub class against its base. A stub does not say what its class derives from; the
 * base comes from the generated code (`$.ig.util.defType`). Instance members are inherited from
 * the nearest base that has a stub, static members and constructors are not.
 */
function resolveStubInheritance(definition, context) {
    const { byName, runtimeBases } = context;
    const inheritance = [];
    for (let name = definition.base; name && !inheritance.includes(name);
        name = byName.get(name)?.base ?? runtimeBases.get(name)) {
        inheritance.push(name);
    }
    const base = stubBase(definition, context);
    const baseResolved = base?.origin === 'intellisense' ? resolve(base, context) : null;
    const inherit = (own, inherited) => {
        const names = new Set(own.map((member) => member.name));
        return [
            ...own,
            ...inherited
                .filter((member) => !member.static && !names.has(member.name))
                .map((member) => ({ ...member, inheritedFrom: member.inheritedFrom ?? base.fullName })),
        ];
    };
    return {
        inheritance,
        parentWidget: null,
        options: [],
        events: [],
        css: [],
        methods: inherit(definition.methods, baseResolved?.methods ?? []),
        properties: inherit(definition.properties, baseResolved?.properties ?? []),
        constructors: definition.constructors,
    };
}

/** A method of the comment format as a method with one signature. */
function methodWithSignature(method) {
    if (!method || method.signatures) {
        return method;
    }
    const { name, description, examples, parameters, returns, deprecated, documented, inheritedFrom, file, line } = method;
    return {
        name,
        signatures: [{ description, examples, parameters, returns }],
        deprecated,
        documented,
        ...(inheritedFrom ? { inheritedFrom } : {}),
        source: { file, line },
    };
}

/** Replaces `file` and `line` with `source`, recursively through nested options. */
function withSource(member) {
    const { file, line, options, ...rest } = member;
    const result = { ...rest };
    if (options) {
        result.options = options.map(withSource);
    }
    if (file !== undefined) {
        result.source = { file, line };
    }
    return result;
}

const TEXT_KEYS = new Set(['description', 'code']);

/** Replaces the widget name tokens in descriptions and code samples. */
function replaceTokens(value, tokens, missing) {
    if (Array.isArray(value)) {
        return value.map((item) => replaceTokens(item, tokens, missing));
    }
    if (value && typeof value === 'object') {
        const result = {};
        for (const [key, item] of Object.entries(value)) {
            if (TEXT_KEYS.has(key) && typeof item === 'string' && item.includes('%%')) {
                result[key] = item.replace(/%%(\w+)%%/g, (token, name) => {
                    if (tokens[name] !== undefined && tokens[name] !== null) {
                        return tokens[name];
                    }
                    missing.add(token);
                    return token;
                });
            } else {
                result[key] = replaceTokens(item, tokens, missing);
            }
        }
        return result;
    }
    return value;
}

/**
 * Builds the model's types from the definitions of all files.
 *
 * @param {object[]} definitions
 * @param {(diagnostic: object) => void} report
 * @returns {{ types: object[], excluded: { types: object[], members: object[] } }}
 */
export function buildTypes(definitions, report) {
    // The bases the generated code declares, for the stub classes.
    const runtimeBases = new Map();
    // Definitions made inside functions are internal (dialogs a method defines on demand).
    const topLevel = [];
    for (const definition of definitions) {
        if (definition.kind === 'runtime-type') {
            runtimeBases.set(definition.fullName, definition.base);
        } else if (definition.nested) {
            report({
                code: 'nested-definition',
                file: definition.file,
                line: definition.line,
                message: `${definition.fullName} is defined inside a function and is not documented.`,
            });
        } else {
            topLevel.push(definition);
        }
    }
    for (const definition of topLevel) {
        if (definition.origin === 'intellisense' && !definition.base && runtimeBases.get(definition.fullName)) {
            definition.base = runtimeBases.get(definition.fullName);
        }
    }

    // One definition per name: the most documented one.
    const byName = new Map();
    for (const definition of topLevel) {
        const existing = byName.get(definition.fullName);
        if (!existing) {
            byName.set(definition.fullName, definition);
            continue;
        }
        const [kept, dropped] = documentedCount(definition) > documentedCount(existing) ?
            [definition, existing] :
            [existing, definition];
        byName.set(definition.fullName, kept);
        report({
            code: 'duplicate-definition',
            file: dropped.file,
            line: dropped.line,
            message: `${definition.fullName} is also defined in ${kept.file}:${kept.line}; the definition there documents more and is used.`,
        });
    }

    const context = { byName, runtimeBases, resolving: new Set() };

    // Which are documented: a definition with a description or a documented member, and one
    // whose base is documented, since it inherits that documentation.
    const documented = new Map();
    const isDocumented = (definition, seen = new Set()) => {
        if (documented.has(definition.fullName)) {
            return documented.get(definition.fullName);
        }
        if (seen.has(definition.fullName)) {
            return false;
        }
        seen.add(definition.fullName);
        const base = definition.origin === 'intellisense' ?
            stubBase(definition, context) :
            definition.base ? byName.get(definition.base) : undefined;
        const result = documentedCount(definition) > 0 || Boolean(base && isDocumented(base, seen));
        documented.set(definition.fullName, result);
        return result;
    };

    const types = [];
    const excluded = { types: [], members: [] };
    for (const definition of byName.values()) {
        if (!isDocumented(definition)) {
            excluded.types.push({
                fullName: definition.fullName,
                kind: definition.kind,
                reason: 'undocumented',
                source: { file: definition.file, line: definition.line },
            });
            continue;
        }
        for (const { kind, name, reason, file, line } of definition.hidden ?? []) {
            excluded.members.push({
                type: definition.fullName,
                kind,
                name,
                reason,
                source: { file: file ?? definition.file, line: line ?? definition.line },
            });
        }
        const resolved = resolve(definition, context);

        const name = shortName(definition.fullName);
        const type = {
            kind: definition.kind,
            name,
            fullName: definition.fullName,
            namespace: namespaceOf(definition.fullName),
            origin: definition.origin ?? 'comments',
            ...(definition.plugin ? { plugin: true } : {}),
            base: definition.base ?? null,
            inheritance: resolved.inheritance,
            ...(definition.kind === 'widget' ? { parentWidget: resolved.parentWidget } : {}),
            enum: definition.enum ?? false,
            description: definition.description ?? '',
            examples: definition.examples ?? [],
            deprecated: definition.deprecated ?? false,
            constructors: resolved.constructors,
            options: resolved.options.map(withSource),
            properties: (resolved.properties ?? []).map(withSource),
            methods: resolved.methods.map((method) => method.signatures ? withSource(method) : methodWithSignature(method)),
            events: resolved.events.map(withSource),
            css: resolved.css.map(withSource),
            source: { file: definition.file, line: definition.line },
        };
        const tokenName = definition.kind === 'widget' ? name : definition.fullName;
        const tokens = {
            WidgetName: tokenName,
            WidgetNameLowered: tokenName.toLowerCase(),
            ParentWidgetName: resolved.parentWidget,
        };
        const missing = new Set();
        const replaced = replaceTokens(type, tokens, missing);
        for (const token of missing) {
            report({
                code: 'unknown-token',
                file: definition.file,
                line: definition.line,
                message: `${definition.fullName}: ${token} has no value and is left as it is.`,
            });
        }
        types.push(replaced);
    }

    types.sort((a, b) => compareNames(a.fullName, b.fullName));

    // Page names must be unique, regardless of case.
    const seen = new Map();
    for (const type of types) {
        const key = type.name.toLowerCase();
        if (seen.has(key)) {
            report({
                code: 'name-collision',
                file: type.source.file,
                line: type.source.line,
                message: `${type.fullName} and ${seen.get(key)} have the same short name.`,
            });
        } else {
            seen.set(key, type.fullName);
        }
    }
    return { types, excluded };
}
