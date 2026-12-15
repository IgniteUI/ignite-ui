// igHtmlEditor's selection helper, $.ig.SelectionWrapper: lists toggled on the selection, the text nodes
// of an element, a partly wrapped string, and an element inserted at the start of the selection. The
// editor keeps one for the content window; the tests that call its methods make their own.
import { describe, expect, it } from 'vitest';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

describe('igHtmlEditor selection wrapper', () => {
    it('puts the selection into a list and takes it out again, and then formats it bold, with executeAction', () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', '<i>Some content</i>', 'html');
        editor.select(editor.textNode('Some content'));

        $editor.igHtmlEditor('executeAction', 'insertunorderedlist');
        expect(editor.html()).toBe('<ul><li><i>Some content</i></li></ul>');

        $editor.igHtmlEditor('executeAction', 'insertunorderedlist');
        $editor.igHtmlEditor('executeAction', 'bold');
        expect(editor.html()).toBe('<i style="font-weight: bold;">Some content</i>');
    });

    it('finds the text nodes of an element and its descendants, in document order', () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', "<div id='div1'>Some content1<div>Some content2<div>Some content3<div><div><div>", 'html');
        const wrapper = new $.ig.SelectionWrapper(editor.contentWindow());

        const nodes = wrapper._findAllTextNodes($(editor.contentDocument().getElementById('div1')));

        expect(nodes.map((node) => node.data)).toEqual(['Some content1', 'Some content2', 'Some content3']);
    });

    it('splits a string around the part it wraps into the given element', () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', "<div id='div1'>Some new content<div>", 'html');
        const wrapper = new $.ig.SelectionWrapper(editor.contentWindow());
        const $div = $(editor.contentDocument().getElementById('div1'));

        const parts = wrapper._wrapPartialString('Some', 2, 6, $div);

        expect(parts.get().map((node) => [node.nodeName, node.textContent])).toEqual([['#text', 'So'], ['DIV', 'me'], ['#text', '']]);
        expect(parts[1]).toBe($div[0]);
    });

    it('inserts an element at the start of the selection with insertElement', () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', "<div id='div1'>Some content1<div><p id='div2'>Some content2<p>", 'html');
        const wrapper = new $.ig.SelectionWrapper(editor.contentWindow());
        const document = editor.contentDocument();

        wrapper.select($(document.getElementById('div1')));
        wrapper.insertElement($(document.getElementById('div2')));

        expect(editor.html()).toBe('<div id="div1"><p id="div2">Some content2</p>Some content1<div><p></p></div></div>');
        expect(wrapper.getSelectedItem()[0]).toBe(document.getElementById('div1'));
    });
});
