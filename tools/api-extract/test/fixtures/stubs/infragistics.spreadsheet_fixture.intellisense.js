intellisense.annotate(jQuery.ig.spreadsheet.FixtureSelectionMode, function () {
		/// <signature>
		///   <summary>How cells of a fixture are selected.</summary>
		/// </signature>
});
intellisense.annotate(jQuery.ig.spreadsheet.FixtureSelectionMode, {
		/// <field type='FixtureSelectionMode' >One cell at a time.</field>
	single: null,
		/// <field type='FixtureSelectionMode' >Any number of cells,
		///     in one or more ranges.</field>
	extended: null
});

intellisense.annotate(jQuery.ig.spreadsheet.FixtureRangeBase, function () {
	/// <summary>The base of the fixture ranges.</summary>
});
intellisense.annotate(jQuery.ig.spreadsheet.FixtureRangeBase.prototype, {
	clear: function () {
		/// <signature>
		///   <summary>Clears the range.</summary>
		/// </signature>
	},
	isEmpty: function () {
		/// <signature>
		///   <summary>Whether the range has no cells.</summary>
		///   <returns type='Boolean' />
		/// </signature>
	}
});

intellisense.annotate(jQuery.ig.spreadsheet.FixtureRange, function () {
		/// <signature>
		///   <summary>Creates a new instance of the FixtureRange class.</summary>
		/// </signature>
		/// <signature>
		///   <summary>Creates a new instance of the FixtureRange class.</summary>
		///   <param name='firstRow' type='Number' integer='true' >The index of the first row.</param>
		///   <param name='lastRow' type='Number' integer='true' optional='true' >The index of the last row &amp; more.</param>
		/// </signature>
});
intellisense.annotate(jQuery.ig.spreadsheet.FixtureRange, {
	parse: function () {
		/// <signature>
		///   <summary>Parses a range address.</summary>
		///   <param name='address' type='String' >The address, such as A1:B2.</param>
		///   <returns type='FixtureRange' >The range.</returns>
		/// </signature>
	},
		/// <field type='Number' integer='true' >The most rows a range can have.</field>
	maxRowCount: null
});
intellisense.annotate(jQuery.ig.spreadsheet.FixtureRange.prototype, {
	firstRow: function () {
		/// <signature>
		///   <summary>Gets the index of the first row.</summary>
		///   <returns type='Number' integer='true' />
		/// </signature>
		/// <signature>
		///   <summary>Sets the index of the first row.</summary>
		///   <param name='value' type='Number' integer='true'  />
		///   <returns type='Number' integer='true' />
		/// </signature>
	},
	clear: function () {
		/// <signature>
		///   <summary>Clears the values of the range, but not its formats.</summary>
		/// </signature>
	}
});
