/*
* Options that hold nested options, with and without a type in their comment.
*/
(function ($) {
	/* A widget with nested options. */
	$.widget("ui.igNestedTypes", $.ui.igWidget, {
		options: {
			/* Paging settings. */
			paging: {
				/* type="number" The page size. */
				pageSize: 25
			},
			/* The column settings. */
			columnSettings: [
				{
					/* type="string" The column key. */
					columnKey: null
				}
			],
			/* type="string|object" Said by the comment. */
			sorting: {
				/* type="bool" Whether it is case sensitive. */
				caseSensitive: false
			}
		}
	});
}(jQuery));
