// A Markdown summary of a model: counts per type, the members without a comment, what was left
// out and the diagnostics.

function countOptions(options) {
    let documented = 0;
    let all = 0;
    for (const option of options) {
        all++;
        if (option.documented) {
            documented++;
        }
        const nested = countOptions(option.options ?? []);
        documented += nested.documented;
        all += nested.all;
    }
    return { documented, all };
}

/**
 * Counts the documented members of a type, as a reference page shows them.
 *
 * @param {object} type
 * @returns {{ options: number, optionPaths: number, events: number, methods: number, css: number,
 *   properties: number, constructors: number }}
 */
export function countMembers(type) {
    const documented = (members) => members.filter((member) => member.documented).length;
    return {
        options: documented(type.options),
        optionPaths: countOptions(type.options.filter((option) => option.documented)).documented,
        events: documented(type.events),
        methods: documented(type.methods),
        css: documented(type.css),
        properties: documented(type.properties),
        constructors: type.constructors.length,
    };
}

function undocumentedOptions(options, prefix = '') {
    const result = [];
    for (const option of options) {
        if (option.inheritedFrom) {
            continue;
        }
        if (!option.documented) {
            result.push(prefix + option.name);
        }
        result.push(...undocumentedOptions(option.options ?? [], `${prefix}${option.name}.`));
    }
    return result;
}

/**
 * The members a type declares without a comment (inherited members are listed on the type that
 * declares them).
 *
 * @param {object} type
 * @returns {{ options: string[], events: string[], methods: string[], css: string[] }}
 */
export function undocumentedMembers(type) {
    const own = (members) => members
        .filter((member) => !member.inheritedFrom && !member.documented)
        .map((member) => member.name);
    return {
        options: undocumentedOptions(type.options),
        events: own(type.events),
        methods: own(type.methods),
        css: own(type.css),
    };
}

/**
 * @param {object} model
 * @returns {string}
 */
export function report(model) {
    const lines = [];
    const types = model.types;
    const widgets = types.filter((type) => type.kind === 'widget');
    const classes = types.filter((type) => type.kind === 'class');
    const totals = { options: 0, optionPaths: 0, events: 0, methods: 0, css: 0, properties: 0 };
    for (const type of types) {
        const counts = countMembers(type);
        for (const key of Object.keys(totals)) {
            totals[key] += counts[key];
        }
    }
    lines.push(`# API model${model.productVersion ? ` of ${model.productVersion}` : ''}`, '');
    lines.push(`${widgets.length} widgets, ${classes.length} classes ` +
        `(${classes.filter((type) => type.origin === 'intellisense').length} from IntelliSense stubs).`);
    lines.push(`Documented members, inherited ones counted on every type: ${totals.options} top-level options ` +
        `(${totals.optionPaths} with the nested ones), ${totals.events} events, ${totals.methods} methods, ` +
        `${totals.css} theming classes, ${totals.properties} properties.`, '');

    lines.push('## Types', '', '| Type | Kind | Base | Options | Option paths | Events | Methods | Theming | Properties |',
        '|---|---|---|---:|---:|---:|---:|---:|---:|');
    for (const type of types) {
        const counts = countMembers(type);
        lines.push(`| ${type.fullName} | ${type.kind}${type.enum ? ' (enum)' : ''} | ${type.base ?? ''} | ${counts.options} | ` +
            `${counts.optionPaths} | ${counts.events} | ${counts.methods} | ${counts.css} | ${counts.properties} |`);
    }

    lines.push('', '## Members without a comment', '',
        'Declared by the type itself; they are in the model with `documented: false`.', '');
    const undocumentedTotals = { options: 0, topLevelOptions: 0, events: 0, methods: 0, css: 0 };
    const undocumentedLines = [];
    for (const type of types.filter((candidate) => candidate.origin === 'comments')) {
        const members = undocumentedMembers(type);
        undocumentedTotals.options += members.options.length;
        undocumentedTotals.topLevelOptions += members.options.filter((name) => !name.includes('.')).length;
        undocumentedTotals.events += members.events.length;
        undocumentedTotals.methods += members.methods.length;
        undocumentedTotals.css += members.css.length;
        const parts = Object.entries(members)
            .filter(([, names]) => names.length)
            .map(([kind, names]) => `${kind}: ${names.join(', ')}`);
        if (parts.length) {
            undocumentedLines.push(`- **${type.fullName}**: ${parts.join('; ')}`);
        }
    }
    lines.push(`${undocumentedTotals.topLevelOptions} top-level options (${undocumentedTotals.options} with the nested ones), ` +
        `${undocumentedTotals.events} events, ${undocumentedTotals.methods} public methods, ${undocumentedTotals.css} theming classes.`, '');
    lines.push(...undocumentedLines);

    lines.push('', '## Left out', '');
    for (const type of model.excluded.types) {
        lines.push(`- ${type.kind} ${type.fullName} (${type.source.file}:${type.source.line}): ${type.reason}`);
    }
    for (const member of model.excluded.members) {
        lines.push(`- ${member.type} ${member.kind} ${member.name}: ${member.reason}`);
    }

    lines.push('', '## Diagnostics', '');
    for (const diagnostic of model.diagnostics) {
        lines.push(`- ${diagnostic.code} ${diagnostic.file}${diagnostic.line ? `:${diagnostic.line}` : ''}: ${diagnostic.message}`);
    }
    return `${lines.join('\n')}\n`;
}
