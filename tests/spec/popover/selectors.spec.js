// igPopover with `selectors`: one popover on a container, shown for each element in it that the
// selectors match.
import { describe, expect, it } from 'vitest';
import { click, fixture, loadIgnite, waitForEvent } from '#harness';
import { alignment, createPopover, popoverOf, sideOf } from './popover.js';

await loadIgnite({ modules: ['igPopover'] });

/** Shows the popover of `$container` by clicking `target` and resolves with the `ui` of shown. */
async function showFor($container, target) {
    const shown = waitForEvent($container, 'igpopovershown');
    await click(target);
    const { ui } = await shown;
    return ui;
}

describe('igPopover with selectors', () => {
    it('shows for each matching element that gets the focus, with what the contentTemplate function returns for it', async () => {
        const cities = ['Sofia,Bulgaria', 'Madrid,Spain', 'Montevideo,Uruguay', 'Prague,Czech republic', 'Tokyo,Japan', 'London,England'];
        const html = cities.map((city) => `<input style="width: 200px" title="${city}" value="${city}" /><br />`).join('');
        const $container = createPopover({
            direction: 'right',
            position: 'start',
            closeOnBlur: true,
            animationDuration: 5,
            maxHeight: null,
            maxWidth: 260,
            contentTemplate() {
                return `Location: ${this.value}`;
            },
            selectors: 'input',
            headerTemplate: { closeButton: true, title: 'The location of the city' },
            showOn: 'focus',
        }, { html });
        const p = popoverOf($container);

        for (const input of $container.children('input').toArray()) {
            const ui = await showFor($container, input);

            expect(ui.element[0], `element of shown for ${input.value}`).toBe(input);
            expect(p.shown()).toBe(true);
            expect(p.content().text()).toBe(`Location: ${input.value}`);
            expect(p.title().text()).toBe('The location of the city');
            expect(p.closeButton().is(':visible'), 'close button visible').toBe(true);
            expect(sideOf(p.frame(), input), `side of the popover of ${input.value}`).toBe('right');
            expect(alignment(p.frame(), input, 'right'), `alignment of the popover of ${input.value}`).toBe('start');
        }
    });

    it('shows the title of each matching element that is clicked when there is no contentTemplate, without the native tooltip', async () => {
        const fields = [
            ['text', 'Please enter your first and last name'],
            ['number', 'Please enter your age'],
            ['date', 'Please enter your birthdate in format dd/MM/yyyy'],
            ['email', 'Please enter your email for confirmation'],
        ];
        const html = `<table>${fields.map(([type, title]) => `<tr><td><label>${type}</label></td><td><input type="${type}" title="${title}" /></td></tr>`).join('')}
            <tr><td></td><td><input type="submit" value="Register" /></td></tr></table>`;
        const $form = createPopover({
            direction: 'right',
            position: 'start',
            closeOnBlur: false,
            selectors: '[title]',
            animationDuration: 150,
            maxHeight: null,
            maxWidth: 170,
            headerTemplate: { closeButton: true, title: null },
            showOn: 'click',
        }, { html, style: 'position: relative; left: 200px' });
        const p = popoverOf($form);
        const inputs = $form.find('[title]').toArray();

        for (const [index, input] of inputs.entries()) {
            const ui = await showFor($form, input);

            expect(ui.element[0], `element of shown for the ${fields[index][0]} input`).toBe(input);
            expect(p.content().text()).toBe(fields[index][1]);
            // The title is cleared while the popover shows for the element, and given back after.
            expect(input.getAttribute('title'), `title of the ${fields[index][0]} input`).toBe('');
            if (index > 0) {
                expect(inputs[index - 1].getAttribute('title'), 'title of the previous input').toBe(fields[index - 1][1]);
            }
        }
    });

    // A title is text: the browser's own tooltip shows "<b>" in it as it is.
    it('shows the title of a matching element as text, "<" and "&" included', async () => {
        const $container = createPopover({ selectors: '[title]', showOn: 'click' }, { html: '<span title="Fish &amp; &lt;b&gt;chips&lt;/b&gt;">Menu</span>' });
        const p = popoverOf($container);

        await showFor($container, $container.find('span')[0]);

        expect(p.content().text()).toBe('Fish & <b>chips</b>');
        expect(p.content().children()).toHaveLength(0);
    });

    // The replacement the changelog gives to pages that put markup in titles they trust.
    it('shows the markup of a matching element\'s title with a contentTemplate that returns the title', async () => {
        const $container = createPopover({ selectors: '[title]', showOn: 'click', contentTemplate() { return this.getAttribute('title'); } },
            { html: '<span title="Line 1&lt;br/&gt;&lt;b&gt;Line 2&lt;/b&gt;">Menu</span>' });
        const p = popoverOf($container);

        await showFor($container, $container.find('span')[0]);

        expect(p.content().find('br')).toHaveLength(1);
        expect(p.content().find('b').text()).toBe('Line 2');
    });

    // Bug 192052: a popover on an element without an id, for several items.
    it('shows for the items of an element without an id, and renders its popover without ids', async () => {
        const $nav = window.jQuery('<nav></nav>').appendTo(fixture());
        const $ul = createPopover({
            contentTemplate() {
                return '<p> Dummy content </p>';
            },
            selectors: 'li',
            showOn: 'click',
        }, { tag: 'ul', id: null, html: '<li><a>Products</a></li><li><a>Downloads</a></li><li><a>Support</a></li>', parent: $nav[0] });
        const p = popoverOf($ul);

        const ui = await showFor($ul, $ul.find('a').first());

        expect(ui.element[0]).toBe($ul.children('li')[0]);
        expect(document.documentElement.contains(p.popover()[0])).toBe(true);
        expect(p.popover().is(':visible')).toBe(true);
        expect(p.content().text().trim()).toBe('Dummy content');
        expect(p.popover().find('[id]').addBack('[id]')).toHaveLength(0);
    });
});
