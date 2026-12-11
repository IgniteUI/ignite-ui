// The parts of the igGridPaging UI the specs look at, found the way the widget renders them
// (`<grid id>_pager`, `<grid id>_pager_label`, …). Keeping the selectors here lets the specs read as
// behaviour and gives one place to change when the markup changes.

/** Pager parts of the grid `$grid`. Each accessor queries the DOM afresh. */
export function pager($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const root = () => $(`#${id}_pager`);
    return {
        id,
        /** The pager footer. */
        root,
        /** The "1 - 20 of 77 records" label. */
        label: () => $(`#${id}_pager_label`),
        /** The page links (`<li>`), in order. */
        pages: () => root().find('ul.ui-iggrid-pagelist').children('li'),
        /** The page link for a 1-based page number. */
        page: (number) => root().find('ul.ui-iggrid-pagelist').children('li').filter((_, li) => $(li).text().trim() === String(number)),
        /** The highlighted page link. */
        currentPage: () => root().find('li.ui-iggrid-pagecurrent'),
        /** `first`, `prev`, `next` or `last` button. */
        button: (name) => root().find(`.ui-iggrid-${name}page`),
        /** The element the page size drop-down (an igNumericEditor) is created on. */
        pageSizeEditor: () => $(`#${id}_editor`),
        /** The container above the grid that holds the page size drop-down by default. */
        pageSizeAbove: () => $(`#${id}_container`).find('.ui-iggrid-pagesizedropdowncontainerabove'),
        /** The page index drop-down (an igNumericEditor), shown instead of links past `pageCountLimit`. */
        // The class is on the wrapping <div> too; the editor is the <span>.
        pageEditor: () => root().find('span.ui-iggrid-pagedropdowncontainer'),
    };
}

/** The texts of the items in an igNumericEditor's drop-down list. */
export function dropDownItems($editor) {
    return $editor.igNumericEditor('dropDownContainer').children('.ui-igedit-listitem');
}
