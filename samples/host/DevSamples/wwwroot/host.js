// The dev samples host's navigation: lists the samples (/_host/catalog), shows the one in the URL's hash
// (#/samples/grid/paging/basic.html) in the frame, and changes the jQuery line, locale and theme the host serves by.
'use strict';

const tree = document.getElementById('tree');
const viewer = document.getElementById('viewer');
const filter = document.getElementById('filter');
const toolbar = document.getElementById('toolbar');
const home = document.getElementById('home');
const RECENT_KEY = 'devsamples-recent';

function element(tag, properties = {}, ...children) {
    const node = Object.assign(document.createElement(tag), properties);
    node.append(...children);
    return node;
}

/** Every sample with where it sits, by URL. */
const samples = new Map();

/** A select for one setting; the host keeps the choice in a cookie it sets for /_host/settings?<setting>=<value>. */
function fillSelect(select, setting, values, selected) {
    select.replaceChildren(...values.map((value) => element('option', { value, textContent: value, selected: value === selected })));
    select.addEventListener('change', async () => {
        await fetch(`/_host/settings?${new URLSearchParams({ [setting]: select.value })}`);
        const shown = document.querySelector(`.stat[data-setting="${setting}"] strong`);
        if (shown) {
            shown.textContent = select.value;
        }
        if (!viewer.hidden) {
            viewer.contentWindow.location.reload();
        }
    });
}

function renderTree(categories) {
    tree.replaceChildren(...categories.map((category) => element('section', { className: 'category' },
        element('h2', { textContent: category.name }),
        ...category.groups.map((group) => {
            const details = element('details', {},
                element('summary', {}, group.name, element('span', { className: 'count', textContent: group.count })));
            details.dataset.group = group.id;
            for (const section of group.sections) {
                if (section.name) {
                    details.append(element('h3', { textContent: section.name }));
                }
                details.append(element('ul', {}, ...section.samples.map((sample) => {
                    samples.set(sample.url, { ...sample, category: category.name, group: group.name, section: section.name });
                    const link = element('a', { href: `#${sample.url}`, title: sample.title || sample.url },
                        element('span', { textContent: sample.label }));
                    if (sample.kind === 'aspnetcore') {
                        link.append(element('span', { className: 'badge', textContent: 'ASP.NET Core' }));
                    }
                    link.dataset.search = [category.name, group.name, section.name, sample.label, sample.title, sample.url].join(' ').toLowerCase();
                    return element('li', {}, link);
                })));
            }
            return details;
        }))));
}

function renderHome(catalog) {
    const total = [...samples.values()].length;
    const controls = catalog.categories.reduce((n, c) => n + c.groups.length, 0);
    const stat = (value, text, setting) => {
        const node = element('div', { className: 'stat' }, element('strong', { textContent: value }), element('span', { textContent: text }));
        if (setting) {
            node.dataset.setting = setting;
        }
        return node;
    };
    document.getElementById('stats').replaceChildren(
        stat(total, 'samples'),
        stat(controls, 'controls'),
        stat(catalog.settings.jQuery, 'jQuery line', 'jquery'),
        stat(catalog.settings.locale, 'locale', 'locale'),
        stat(catalog.settings.theme, 'theme', 'theme'));
    document.getElementById('sources').replaceChildren(...catalog.sources.map((source) => element('li', { className: source.exists ? '' : 'missing' },
        element('strong', { textContent: `${source.name}: ` }), element('code', { textContent: source.path }), source.exists ? '' : ` (missing) ${source.hint}`)));
    const missing = catalog.sources.filter((source) => !source.exists);
    const problems = document.getElementById('problems');
    problems.hidden = missing.length === 0;
    problems.replaceChildren(...missing.map((source) => element('p', { textContent: `The ${source.name} sources are missing. ${source.hint}` })));
    renderRecent();
}

function readRecent() {
    try {
        return JSON.parse(localStorage.getItem(RECENT_KEY)) ?? [];
    } catch {
        return [];
    }
}

function renderRecent() {
    const recent = readRecent().filter((url) => samples.has(url));
    document.getElementById('no-recent').hidden = recent.length > 0;
    document.getElementById('recent').replaceChildren(...recent.map((url) => {
        const sample = samples.get(url);
        return element('li', {}, element('a', { href: `#${url}`, textContent: `${sample.group} › ${sample.section ? `${sample.section} › ` : ''}${sample.label}` }));
    }));
}

function remember(url) {
    try {
        localStorage.setItem(RECENT_KEY, JSON.stringify([url, ...readRecent().filter((u) => u !== url)].slice(0, 10)));
    } catch {
        // No storage (a private window): nothing to remember.
    }
}

function applyFilter() {
    const words = filter.value.toLowerCase().split(/\s+/).filter(Boolean);
    let any = false;
    for (const category of tree.querySelectorAll('.category')) {
        let shownInCategory = 0;
        for (const details of category.querySelectorAll('details')) {
            let shownInGroup = 0;
            for (const list of details.querySelectorAll('ul')) {
                let shownInList = 0;
                for (const link of list.querySelectorAll('a')) {
                    const match = words.every((word) => link.dataset.search.includes(word));
                    link.parentElement.hidden = !match;
                    shownInList += match ? 1 : 0;
                }
                list.hidden = shownInList === 0;
                if (list.previousElementSibling?.tagName === 'H3') {
                    list.previousElementSibling.hidden = shownInList === 0;
                }
                shownInGroup += shownInList;
            }
            details.hidden = shownInGroup === 0;
            if (words.length) {
                details.open = shownInGroup > 0;
            }
            shownInCategory += shownInGroup;
        }
        category.hidden = shownInCategory === 0;
        any ||= shownInCategory > 0;
    }
    document.getElementById('no-match').hidden = any;
}

/** The sample URL in the hash, if it is one of this host's: same origin, under /samples/ or /aspnetcore/. */
function sampleFromHash() {
    let target;
    try {
        target = new URL(decodeURIComponent(location.hash.slice(1)), location.origin);
    } catch {
        return null;
    }
    const ours = target.origin === location.origin && /^\/(samples|aspnetcore)\//.test(target.pathname);
    return ours ? target.pathname + target.search : null;
}

function show() {
    const url = sampleFromHash();
    for (const link of tree.querySelectorAll('a[aria-current]')) {
        link.removeAttribute('aria-current');
    }
    home.hidden = Boolean(url);
    toolbar.hidden = viewer.hidden = !url;
    if (!url) {
        renderRecent();
        document.title = 'Ignite UI dev samples';
        return;
    }
    if (viewer.getAttribute('src') !== url) {
        viewer.src = url;
    }
    const sample = samples.get(url.split('?')[0]);
    const crumbs = sample ? [sample.group, sample.section, sample.label].filter(Boolean) : [url];
    document.getElementById('crumbs').replaceChildren(...crumbs.map((text) => element('span', { textContent: text })));
    document.getElementById('path').textContent = url;
    document.getElementById('open').href = url;
    const edit = document.getElementById('edit');
    edit.hidden = !sample;
    if (sample) {
        edit.href = `vscode://file/${encodeURI(sample.file.replace(/\\/g, '/'))}`;
        document.title = `${crumbs.join(' › ')} · Ignite UI dev samples`;
        remember(sample.url);
    }
    const link = [...tree.querySelectorAll('a')].find((a) => a.getAttribute('href') === `#${url}`);
    if (link) {
        link.setAttribute('aria-current', 'page');
        link.closest('details').open = true;
        link.scrollIntoView({ block: 'nearest' });
    }
}

document.getElementById('reload').addEventListener('click', () => viewer.contentWindow.location.reload());
filter.addEventListener('input', applyFilter);
filter.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const first = [...tree.querySelectorAll('a')].find((a) => !a.closest('[hidden]'));
        if (first) {
            location.hash = first.getAttribute('href');
        }
    } else if (event.key === 'Escape') {
        filter.value = '';
        applyFilter();
    }
});
document.addEventListener('keydown', (event) => {
    const typing = /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName);
    if (event.key === '/' && !typing) {
        event.preventDefault();
        filter.focus();
        filter.select();
    } else if (event.key === 'r' && !typing && !event.ctrlKey && !event.metaKey && !viewer.hidden) {
        viewer.contentWindow.location.reload();
    }
});
window.addEventListener('hashchange', show);

const catalog = await fetch('/_host/catalog').then((response) => response.json());
fillSelect(document.getElementById('jquery'), 'jquery', catalog.settings.jQueryLines, catalog.settings.jQuery);
fillSelect(document.getElementById('locale'), 'locale', catalog.settings.locales, catalog.settings.locale);
fillSelect(document.getElementById('theme'), 'theme', catalog.settings.themes, catalog.settings.theme);
renderTree(catalog.categories);
renderHome(catalog);
show();
