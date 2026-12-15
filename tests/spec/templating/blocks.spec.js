// $.ig.tmpl blocks (infragistics.templating.advanced): {{if}}, {{elseif}} and {{else}}, {{each}}
// over an array property with $data and $index, nested and sequential blocks, and content around them.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { items, itemsByIndex, pointLists, points, success } from './data.js';

const $ = await loadIgnite({ modules: ['infragistics.templating.advanced'], theme: false });

describe('$.ig.tmpl {{if}} blocks', () => {
    it('renders the {{if}} or the {{else}} part for each record', () => {
        const template = '{{if $i % 2 === 0}}<span id="${Value}" class="ui-even">${Text}</span>{{else}}<span id="${Value}" class="ui-odd">${Text}</span>{{/if}}';

        expect($.ig.tmpl(template, items())).toBe(
            '<span id="1" class="ui-even">Item 1</span><span id="2" class="ui-odd">Item 2</span><span id="3" class="ui-even">Item 3</span>');
    });

    it('substitutes the index of each record for $i inside a block', () => {
        expect($.ig.tmpl('{{if true}}<b>$i: ${Text}</b>{{/if}}', items())).toBe('<b>0: Item 1</b><b>1: Item 2</b><b>2: Item 3</b>');
    });

    it('takes $i for 0 with a single record', () => {
        expect($.ig.tmpl('{{if $i === 0}}<b>$i: ${Template}</b>{{else}}not first{{/if}}', success())).toBe('<b>0: Success</b>');
    });

    it('renders an {{if}} block for a single record', () => {
        expect($.ig.tmpl('{{if true}}<span class="ui-even">${Template}</span>{{/if}}', success())).toBe('<span class="ui-even">Success</span>');
    });

    it('renders the first part whose condition holds, with {{elseif}}', () => {
        const template = '{{if ${Cond} }}${Value}{{elseif ${Value} == 3}}${Text}{{else}}Testing{{/if}}';

        expect($.ig.tmpl(template, itemsByIndex)).toBe('Testing2Item 3');
    });

    it('takes null properties as false in conditions', () => {
        const template = '{{if ${Field} }}${Field.Value1} > ${Field.Value2}{{elseif ${Field2} }}${Field2.Value3}{{/if}}';
        const records = [{ Field: { Value1: 1, Value2: 0 }, Field2: null }, { Field: null, Field2: { Value3: 'a' } }];

        expect($.ig.tmpl(template, records)).toBe('1 > 0a');
    });

    it('compares nested properties in conditions', () => {
        expect($.ig.tmpl('{{if ${point.x} == 1}}${point.y}{{/if}}', points())).toBe('1');
    });

    it('renders nested {{if}} blocks', () => {
        const records = [
            { prop1: 0, prop2: 1, prop3: 2 },
            { prop1: '00', prop2: 10, prop3: 20 },
            { prop1: '000', prop2: 100, prop3: 200 },
        ];
        const template = '{{if ${prop1} !== 0}}{{if ${prop2} !== 100}}Value: ${prop3}{{else}}Value: ${prop2}{{/if}}{{else}}Value: ${prop1}{{/if}}';

        expect($.ig.tmpl(template, records)).toBe('Value: 0Value: 20Value: 100');
    });

    it('renders the content around a block', () => {
        const template = '<tr id="${Value}">{{if ${Cond} }}<td>Text: ${Text}</td>{{else}}<td>&nbsp;</td>{{/if}}</tr>';

        expect($.ig.tmpl(template, items())).toBe(
            '<tr id="1"><td>&nbsp;</td></tr><tr id="2"><td>Text: Item 2</td></tr><tr id="3"><td>&nbsp;</td></tr>');
    });

    // Bug 102102: the spaces around the content of a block were lost.
    it('keeps the spaces inside a block, with or without a space after the condition', () => {
        expect($.ig.tmpl('{{if ${Value} == 1}} ${Value} {{/if}}', items())).toBe(' 1 ');
        expect($.ig.tmpl('{{if ${Value}== 1}} ${Value}{{/if}}', items())).toBe(' 1');
    });
});

describe('$.ig.tmpl {{each}} blocks', () => {
    it('renders its content for each item of an array property, with or without a space before }}', () => {
        const expected = '<li>X: 1, Y: 1</li><li>X: 2, Y: 2</li><li>X: 1a, Y: 1a</li><li>X: 2a, Y: 2a</li>';

        expect($.ig.tmpl('{{each ${point} }}<li>X: ${point.x}, Y: ${point.y}</li>{{/each}}', pointLists())).toBe(expected);
        expect($.ig.tmpl('{{each ${point}}}<li>X: ${point.x}, Y: ${point.y}</li>{{/each}}', pointLists())).toBe(expected);
    });

    it('substitutes the item for $data and its index for $index', () => {
        expect($.ig.tmpl('<ul>{{each ${entries}}}<li>$index: $data</li>{{/each}}</ul>', [{ entries: [1, 2, 3, 4] }])).toBe(
            '<ul><li>0: 1</li><li>1: 2</li><li>2: 3</li><li>3: 4</li></ul>');
    });

    it('renders sequential {{each}} blocks, over the same property and another', () => {
        const template = '<div><ul>{{each ${prop1} }}<li>${prop1.subprop1}</li>{{/each}}</ul>' +
            '<div>{{each ${prop2} }}<span>${prop2.subprop1}</span>{{/each}}</div>' +
            '<ul>{{each ${prop1} }}<li>${prop1.subprop2}</li>{{/each}}</ul></div>';
        const record = {
            prop1: [{ subprop1: 1, subprop2: 'a' }, { subprop1: 2, subprop2: 'b' }, { subprop1: 3, subprop2: 'c' }, { subprop1: 4, subprop2: 'd' }],
            prop2: [{ subprop1: 'asd' }, { subprop1: 'qwe' }, { subprop1: 'zxc' }],
        };

        expect($.ig.tmpl(template, record)).toBe(
            '<div><ul><li>1</li><li>2</li><li>3</li><li>4</li></ul>' +
            '<div><span>asd</span><span>qwe</span><span>zxc</span></div>' +
            '<ul><li>a</li><li>b</li><li>c</li><li>d</li></ul></div>');
    });
});
