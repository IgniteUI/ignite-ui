/*
* A nested option the derived widget removes is not inherited from the base.
*/
(function ($) {
	/* A base widget with nested options. */
	$.widget("ui.igNestedBase", $.ui.igWidget, {
		options: {
			/* type="object" The columns. */
			cols: {
				/* type="string" The key. */
				key: null,
				/* type="string" An option the derived widget removes. */
				old: null
			}
		}
	});
	/* A derived widget that removes cols.old. */
	$.widget("ui.igNestedDerived", $.ui.igNestedBase, {
		options: {
			cols: {
				/* @Removed@ type="string" Not in this widget. */
				old: null
			}
		}
	});
}(jQuery));
