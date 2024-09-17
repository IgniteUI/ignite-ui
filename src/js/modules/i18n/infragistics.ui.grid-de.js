/*!@license
* Infragistics.Web.ClientUI Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define, jQuery */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.de = $.ig.locale.de || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.de.Grid = {
			noSuchWidget: "{featureName} wurde nicht erkannt. Überprüfen, dass eine solche Funktion existiert und die Schreibweise richtig ist.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns ist aktiviert, aber es gibt keine Datensätze in der Datenquelle, um die Spalten zu bestimmen",
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			optionChangeNotScrollingGrid: "{optionName} kann nach der Initialisierung nicht bearbeitet werden, weil das Raster zu Beginn nicht abrollt und ein komplettes erneutes Rendering notwendig sein wird. Diese Option sollte während der Initialisierung festgelegt werden.",
			widthChangeFromPixelsToPercentagesNotSupported: "Die Option Rasterbreite kann nicht dynamisch von Pixeln auf Prozente umgestellt werden.",
			widthChangeFromPercentagesToPixelsNotSupported: "Die Option Rasterbreite kann nicht dynamisch von Prozenten auf Pixel umgestellt werden.",
			noPrimaryKeyDefined: "Es wurde kein Primärschlüssel für das Raster definiert. Um Features wie Grid Editing verwenden zu können, muss ein Primärschlüssel definiert werden.",
			indexOutOfRange: "Der angegebene Reihenindex liegt außerhalb des zulässigen Bereichs. Ein Reihenindex zwischen {0} und {max} sollte zur Verfügung stehen.",
			noSuchColumnDefined: "Der angegebene Spaltenschlüssel stimmt mit keiner der angegebenen Rasterspalten überein.",
			columnIndexOutOfRange: "Der angegebene Spaltenindex liegt außerhalb des zulässigen Bereichs. Ein Spaltenindex zwischen {0} und {max} sollte zur Verfügung stehen.",
			recordNotFound: "Ein Datensatz mit ID {id} konnte in der Datenansicht nicht gefunden werden. Überprüfen Sie die ID, die für die Suche verwendet wurde, und passen Sie sie, wenn nötig, an.",
			columnNotFound: "Eine Spalte mit Schlüssel {key} konnte nicht gefunden werden. Überprüfen Sie den Schlüssel, der für die Suche verwendet wurde, und passen Sie ihn, wenn nötig, an.",
			colPrefix: "Spalte ",
			columnVirtualizationRequiresWidth: "Virtualisierung / columnVirtualization ist auf True festgelegt, es konnte jedoch keine Breite für die Rasterspalten abgeleitet werden. Legen Sie entweder a) Rasterbreite oder b) defaultColumnWidth fest oder c) definieren Sie die Breite für jede Spalte",
			virtualizationRequiresHeight: "Virtualisierung ist auf True festgelegt, daher muss auch die Rasterhöhe festgelegt werden.",
			colVirtualizationDenied: "columnVirtualization gilt nur für feste Virtualisierung",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns ist auf False festgelegt, im Raster sind jedoch keine Spalten definiert. Bitte legen Sie autoGenerateColumns auf True fest oder geben Sie manuell Spalten an",
			templatingEnabledButNoTemplate: "jQueryTemplating ist auf True festgelegt, es ist jedoch kein rowTemplate definiert.",
			expandTooltip: "Zeile erweitern",
			collapseTooltip: "Zeile reduzieren",
			movingNotAllowedOrIncompatible: "Das Verschieben der angeforderten Spalte konnte nicht abgeschlossen werden. Die Spalte wurde nicht gefunden oder das Ergebnis war nicht mit dem Spaltenlayout kompatibel.",
			allColumnsHiddenOnInitialization: "Es können nicht alle Rasterspalten ausgeblendet werden. Bitte stellen Sie mindestens eine der Spalten so ein, dass sie angezeigt wird.",
			virtualizationNotSupportedWithAutoSizeCols: "Die Virtualisierung erfordert eine andere Spaltenbreiten-Konfiguration als '*'. Die Spaltenbreite sollte als Pixelzahl eingestellt sein.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Die Spaltenvirtualisierung wird nicht unterstützt wenn die Rasterbreite in der Einheit Prozent angegeben wird.",
			mixedWidthsNotSupported: "Gemischte/partielle Einstellungen der Spaltenbreite werden nicht unterstützt. Es werden keine Szenarien unterstützt, bei denen einige Spaltenbreiten in Prozent eingestellt sind, während andere in Pixel eingestellt sind (oder gar nicht angegeben werden).",
			multiRowLayoutColumnError: "Die Spalte mit dem Schlüssel: {key1} konnte nicht zum mehrzeiligen Layout hinzugefügt werden, da ihr Platz im Layout bereits von der Spalte mit dem Schlüssel: {key2} eingenommen wurde.",
			multiRowLayoutNotComplete: "Das mehrzeilige Layout ist nicht vollständig. Die Spaltendefinition erstellt ein Layout mit Leerräumen, das nicht korrekt gerendert werden kann.",
			multiRowLayoutMixedWidths: "Vermischte Breiten (Prozent und Pixel) werden im Multi-Row Layout nicht unterstützt. Definieren Sie bitte alle Spaltenbreiten in Pixeln oder Prozent. ",
			multiRowLayoutHidingNotSupported: "Das mehrzeilige Layout unterstützt keine ausgeblendeten Spalten. Das mehrzeilige Layout unterstützt keine ausgeblendeten Spalten.Bitte entfernen Sie ausgeblendete Spalten aus den Spaltendefinitionen.",
			scrollableGridAreaNotVisible: "Fixierte Kopf- und Fußzeilenbereiche sind größer als die verfügbare Rasterhöhe. Der verschiebbare Bereich ist nicht sichtbar. Legen Sie bitte eine größere Rasterhöhe fest.",
			featureNotSupportedWithMRL: "{featureName} wird von mehrzeiligem Layout nicht unterstützt. Bitte entfernen Sie die Funktion aus der Funktionsliste.",
			editorTypeCannotBeDetermined: 'Bei der Aktualisierung waren nicht genügend Informationen zur richtigen Bestimmung des für die Spalte zu verwendenden Editortyps vorhanden: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.de.HierarchicalGrid = {
		noPrimaryKey: "Für das igHierarchicalGrid Widget muss ein Primärschlüssel definiert werden.",
			expandTooltip: "Zeile erweitern",
			collapseTooltip: "Zeile reduzieren"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.de.GridFeatureChooser = {
		featureChooserTooltip: "Featureauswahl"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.de.GridFiltering = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			startsWithNullText: "Beginnt mit...",
			endsWithNullText: "Endet mit...",
			containsNullText: "Enthält...",
			doesNotContainNullText: "Enthält nicht...",
			equalsNullText: "Gleich...",
			doesNotEqualNullText: "Nicht gleich...",
			greaterThanNullText: "Größer als...",
			lessThanNullText: "Kleiner als...",
			greaterThanOrEqualToNullText: "Größer als oder gleich...",
			lessThanOrEqualToNullText: "Kleiner als oder gleich...",
			onNullText: "Am...",
			notOnNullText: "Nicht am...",
			afterNullText: "Nach",
			beforeNullText: "Vor",
			emptyNullText: "Leer",
			notEmptyNullText: "Nicht leer",
			nullNullText: "Null",
			notNullNullText: "Nicht Null",
			emptyLabel: "Leer",
			notEmptyLabel: "Nicht leer",
			nullLabel: "Null",
			notNullLabel: "Nicht Null",
			startsWithLabel: "Beginnt mit",
			endsWithLabel: "Endet mit",
			containsLabel: "Enthält",
			doesNotContainLabel: "Enthält nicht",
			equalsLabel: "Gleich",
			doesNotEqualLabel: "Nicht gleich",
			greaterThanLabel: "Größer als",
			lessThanLabel: "Kleiner als",
			greaterThanOrEqualToLabel: "Größer als oder gleich",
			lessThanOrEqualToLabel: "Kleiner als oder gleich",
			trueLabel: "Wahr",
			falseLabel: "Falsch",
			afterLabel: "Nach",
			beforeLabel: "Vor",
			todayLabel: "Heute",
			yesterdayLabel: "Gestern",
			thisMonthLabel: "Dieser Monat",
			lastMonthLabel: "Letzter Monat",
			nextMonthLabel: "Nächster Monat",
			thisYearLabel: "Dieses Jahr",
			lastYearLabel: "Letztes Jahr",
			nextYearLabel: "Nächstes Jahr",
			atLabel: "At",
			atNullText: "At...",
			notAtLabel: "Not at",
			notAtNullText: "Not at...",
			atBeforeLabel: "At or before",
			atBeforeNullText: "At or before...",
			atAfterLabel: "At or after",
			atAfterNullText: "At or after...",
			clearLabel: "Filter löschen",
			noFilterLabel: "Kein",
			onLabel: "Am",
			notOnLabel: "Nicht am",
			advancedButtonLabel: "Erweitert",
			filterDialogCaptionLabel: "Erweiterter Filter",
			filterDialogConditionLabel1: "Datensätze anzeigen, die übereinstimmen mit ",
			filterDialogConditionLabel2: " der folgenden Kriterien",
			filterDialogConditionDropDownLabel: "Filterbedingung",
			filterDialogOkLabel: "Suchen",
			filterDialogCancelLabel: "Abbrechen",
			filterDialogAnyLabel: "ANY",
			filterDialogAllLabel: "ALL",
			filterDialogAddLabel: "Hinzufügen",
			filterDialogErrorLabel: "Maximale Filterzahl überschritten",
			filterDialogCloseLabel: "Filterdialog schließen",
			filterSummaryTitleLabel: "Suchergebnisse",
			filterSummaryTemplate: "${matches} übereinstimmende Datensätze",
			filterDialogClearAllLabel: "ALL löschen",
			filterEditorLabel: "Filtereditor ${editorType} für Spalte ${columnName}",
			tooltipTemplate: "${condition} Filter angewendet",
			dropDownButtonLabel: "Filter-Dropdown-Menü umschalten",
			advancedFilterButtonLabel: "Erweiterten Filterdialog öffnen",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Filter ausblenden",
			featureChooserTextHide: "Filter anzeigen",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Erweiterter Filter",
			virtualizationSimpleFilteringNotAllowed: "Wenn die horizontale Virtualisierung aktiviert ist, wird die einfache Filterung (Filterzeile) nicht unterstützt. Bitte legen Sie den Modus auf 'erweitert' fest und/oder aktivieren Sie advancedModeEditorsVisible nicht",
			multiRowLayoutSimpleFilteringNotAllowed: "Mehrzeiliges Layout erfordert einen anderen Filtertyp. Stellen Sie den Filtermodus auf „advanced“",
			featureChooserNotReferenced: "Featureauswahl-Skript ist nicht referenziert. Um den Erhalt dieser Fehlermeldung zu vermeiden, schließen Sie bitte die Datei ig.ui.grid.featurechooser.js ein oder verwenden Sie das Ladeprogramm oder eine der kombinierten Skript-Dateien.",
			conditionListLengthCannotBeZero: "Das Array für die conditionList in columnSettings ist leer. Ein passendes Array für die conditionList sollte zur Verfügung stehen.",
			conditionNotValidForColumnType: "Die Bedingung '{0}' gilt nicht für die aktuelle Konfiguration. Sie sollte durch eine Bedingung ersetzt werden, die zum Spaltentyp {1} passt.",
			defaultConditionContainsInvalidCondition: "defaultExpression für Spalte '{0}' enthält eine unerlaubte Bedingung. Sie sollte durch eine Bedingung ersetzt werden, die zum Spaltentyp {0} passt.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "Die anfängliche in den columnSettings für Spalte '{0}' eingestellte Bedingung gehört nicht zum Standard (oder zu benutzerdefinierten Bedingungen) oder ist nicht im unter columnSettins eingestellten Array für die conditionList verfügbar. Bitte eine gültige Bedingung anwenden."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.de.GridGroupBy = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			emptyGroupByAreaContent: "Ziehen Sie eine Spalte hierher oder {0} zu Gruppiert nach",
			emptyGroupByAreaContentSelectColumns: "Spalten auswählen",
			emptyGroupByAreaContentSelectColumnsCaption: "Spalten auswählen",
			expandTooltip: "Gruppierte Zeile erweitern",
			collapseTooltip: "Gruppierte Zeile reduzieren",
			removeButtonTooltip: "Gruppierte Spalte entfernen",
			modalDialogCaptionButtonDesc: "Klicken, um aufsteigend zu sortieren",
			modalDialogCaptionButtonAsc: "Klicken, um absteigend zu sortieren",
			modalDialogCaptionButtonUngroup: "Klicken, um Gruppierung aufzuheben",
			modalDialogGroupByButtonText: "Gruppieren nach",
			modalDialogCaptionText: 'Zu Gruppieren nach hinzufügen',
			modalDialogDropDownLabel: 'Anzeige:',
			modalDialogClearAllButtonLabel: 'Alle löschen',
			modalDialogRootLevelHierarchicalGrid: 'Stamm',
			modalDialogDropDownButtonCaption: "Klicken, um anzuzeigen/auszublenden",
			modalDialogButtonApplyText: 'Übernehmen',
			modalDialogButtonCancelText: 'Abbrechen',
			fixedVirualizationNotSupported: 'Die GroupBy-Funktion funktioniert nicht bei der fixierten Virtualisierung.',
			summaryRowTitle: 'Gruppierungszusammenfassungszeile',
			summaryIconTitle: "Auswahl für {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.de.GridHiding = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			columnChooserDisplayText: "Spaltenwahl",
			hiddenColumnIndicatorTooltipText: "Ausgeblendete Spalte(n)",
			columnHideText: "Ausblenden",
			columnChooserCaptionLabel: "Spaltenauswahl",
			columnChooserCheckboxesHeader: "Ansicht",
			columnChooserColumnsHeader: "Spalte",
			columnChooserCloseButtonTooltip: "Schließen",
			hideColumnIconTooltip: "Ausblenden",
			featureChooserNotReferenced: "Featureauswahl-Skript ist nicht referenziert. Um den Erhalt dieser Fehlermeldung zu vermeiden, schließen Sie bitte die Datei ig.ui.grid.featurechooser.js ein oder verwenden Sie eine der kombinierten Skript-Dateien.",
			columnChooserShowText: "Anzeigen",
			columnChooserHideText: "Ausblenden",
			columnChooserResetButtonLabel: "Zurücksetzen",
			columnChooserButtonApplyText: 'Übernehmen',
			columnChooserButtonCancelText: 'Abbrechen'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.de.GridResizing = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			noSuchVisibleColumn: "Mit dem angegebenen Schlüssel konnte keine sichtbare Spalte gefunden werden. Sie können nur die Größe sichtbarer Spalten ändern.",
			resizingAndFixedVirtualizationNotSupported: "Die Funktion zur Größenänderung funktioniert nicht, wenn bei fixiertem virtualizationMode entweder die Virtualisierung oder die Spaltenvirtualisierung aktiviert ist. Um diese Ausnahme zu verhindern stellen Sie virtualizationMode bitte auf 'continuous' oder verwenden Sie nur rowVirtualization."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.de.GridPaging = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			pageSizeDropDownLabel: "Anzeigen ",
			pageSizeDropDownTrailingLabel: "Datensätze",
			//pageSizeDropDownTemplate: "${dropdown} Datensätze anzeigen",
			nextPageLabelText: "Weiter",
			prevPageLabelText: "Zurück",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "S.",
			currentPageDropDownTrailingLabel: "von ${count}",
			//currentPageDropDownTemplate: "S. ${dropdown} von ${count}",
			currentPageDropDownTooltip: "Seitenindex auswählen",
			pageSizeDropDownTooltip: "Anzahl der Datensätze pro Seite auswählen",
			pagerRecordsLabelTooltip: "Aktueller Datensatzbereich",
			prevPageTooltip: "Zur vorherigen Seite wechseln",
			nextPageTooltip: "Zur nächsten Seite wechseln",
			firstPageTooltip: "Zur ersten Seite wechseln",
			lastPageTooltip: "Zur letzten Seite wechseln",
			pageTooltipFormat: "Seite ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} von ${recordCount} Datensätzen",
			invalidPageIndex: "Ungültiger Seitenindex - er sollte größer oder gleich 0 und niedriger als die Seitenzahl sein"
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.de.GridSelection = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			persistenceImpossible: "Für die dauerhafte Auswahl zwischen Zuständen ist es erforderlich, dass die igGrid's primaryKey-Option eingestellt ist. Um den Erhalt dieses Fehlers zu vermeiden definieren Sie bitte einen primary key oder deaktivieren Sie die Dauerhaftigkeit."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.de.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			selectionNotLoaded: "igGridSelection ist nicht initialisiert. Um den Erhalt dieser Fehlermeldung zu vermeiden, aktivieren Sie bitte das Feature Selection für das Raster oder legen Sie die Eigenschaft requireSelection property der Funktion Row Selectors auf False fest.",
			columnVirtualizationEnabled: "igGridRowSelectors wird bei aktivierter Spaltenvirtualisierung nicht unterstützt. Verwenden Sie rowVirtualization oder stellen Sie den virtualizationMode auf 'continuous'.",
			selectedRecordsText: "Sie haben ${checked} Datensätze ausgewählt.",
			deselectedRecordsText: "Sie haben die Auswahl von ${unchecked} Datensätzen aufgehoben.",
			selectAllText: "Wählen Sie alle ${totalRecordsCount} Datensätze aus",
			deselectAllText: "Heben Sie die Auswahl von allen ${totalRecordsCount} Datensätzen auf",
			requireSelectionWithCheckboxes: "Eine Auswahl ist erforderlich, wenn aktivierte Kontrollkästchen vorhanden sind"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.de.GridSorting = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			sortedColumnTooltip: 'sortiert ${direction}',
			unsortedColumnTooltip: 'Klicken, um Spalte zu sortieren',
			ascending: 'aufsteigend',
			descending: 'absteigend',
			modalDialogSortByButtonText: 'Sortieren nach',
			modalDialogResetButton: "Zurücksetzen",
			modalDialogCaptionButtonDesc: "Klicken, um absteigend zu sortieren",
			modalDialogCaptionButtonAsc: "Klicken, um aufsteigend zu sortieren",
			modalDialogCaptionButtonUnsort: "Klicken, um Sortierung zu entfernen",
			featureChooserText: "Mehrere sortieren",
			modalDialogCaptionText: "Mehrere sortieren",
			modalDialogButtonApplyText: 'Übernehmen',
			modalDialogButtonCancelText: 'Abbrechen',
			sortingHiddenColumnNotSupport: 'Sortierung von ausgeblendeten Spalten wird nicht unterstützt',
			featureChooserSortAsc: 'Aufsteigend sortieren',
			featureChooserSortDesc: 'Absteigend sortieren'
			//modalDialogButtonSlideCaption: "Klicken, um sortierte Spalten anzuzeigen/auszublenden"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.de.GridSummaries = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			featureChooserText: "Übersicht ausblenden",
			featureChooserTextHide: "Übersicht anzeigen",
			dialogButtonOKText: 'OK',
			dialogButtonCancelText: 'Abbrechen',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Zusammenfassungen anzeigen/ausblenden',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Anzahl',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Max',
			defaultSummaryRowDisplayLabelSum: 'Summe',
			defaultSummaryRowDisplayLabelAvg: 'Durchschnitt',
			defaultSummaryRowDisplayLabelCustom: 'Benutzerdefiniert',
			calculateSummaryColumnKeyNotSpecified: "Bitte geben Sie den Spaltenschlüssel für die Berechnung der Zusammenfassung an",
			featureChooserNotReferenced: "Featureauswahl-Skript ist nicht referenziert. Um den Erhalt dieser Fehlermeldung zu vermeiden, schließen Sie bitte die Datei ig.ui.grid.featurechooser.js ein oder verwenden Sie eine der kombinierten Skript-Dateien."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.de.GridUpdating = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			doneLabel: 'Fertig',
			doneTooltip: 'Bearbeitung beenden und aktualisieren',
			cancelLabel: 'Abbrechen',
			cancelTooltip: 'Bearbeitung beenden und nicht aktualisieren',
			addRowLabel: 'Neue Zeile hinzufügen',
			addRowTooltip: 'Klicken, um eine neue Zeile hinzuzufügen',
			deleteRowLabel: 'Zeile löschen',
			deleteRowTooltip: 'Zeile löschen',
			igTextEditorException: 'Es ist momentan nicht möglich, Zeichenfolgen-Spalten im Raster zu aktualisieren. ui.igTextEditor sollte zuerst geladen werden.',
			igNumericEditorException: 'Es ist momentan nicht möglich, numerische Spalten im Raster zu aktualisieren. ui.igNumericEditor sollte zuerst geladen werden.',
			igCheckboxEditorException: 'Es ist momentan nicht möglich, Kontrollkästchen-Spalten im Raster zu aktualisieren. ui.igCheckboxEditor sollte zuerst geladen werden.',
			igCurrencyEditorException: 'Es ist momentan nicht möglich, numerische Spalten mit Währungsformat im Raster zu aktualisieren. ui.igCurrencyEditor sollte zuerst geladen werden.',
			igPercentEditorException: 'Es ist momentan nicht möglich, numerische Spalten mit Prozentformat im Raster zu aktualisieren. ui.igPercentEditor sollte zuerst geladen werden.',
			igDateEditorException: 'Es ist momentan nicht möglich, Daten-Spalten im Raster zu aktualisieren. ui.igDateEditor sollte zuerst geladen werden.',
			igDatePickerException: 'Es ist momentan nicht möglich, Daten-Spalten im Raster zu aktualisieren. ui.igDatePicker sollte zuerst geladen werden.',
			igTimePickerException: 'Es ist momentan nicht möglich, Daten-Spalten im Raster zu aktualisieren. ui.igTimePicker sollte zuerst geladen werden.',
			igComboException: 'Um den Kombinationstyp für ui.igGrid zu verwenden, muss ui.igCombo geladen werden',
			igRatingException: 'Um igRating als Editor für ui.igGrid zu verwenden, muss ui.igRating geladen werden',
			igValidatorException: 'Für die in igGridUpdating definierten Überprüfungsoptionen muss ui.igValidator geladen werden',
			noPrimaryKeyException: 'Um Aktualisierungsvorgänge zu unterstützen, nachdem eine Zeile gelöscht wurde, muss die Anwendung "primaryKey" in Optionen von igGrid definieren.',
			hiddenColumnValidationException: 'Eine Zeile mit ausgeblendeter Spalte mit aktivierter Überprüfung kann nicht bearbeitet werden.',
			dataDirtyException: 'Raster hat ausstehende Transaktionen, die das Rendern der Daten beeinflussen können Um eine Ausnahme zu vermeiden, kann die Anwendung die Option "autoCommit" von igGrid aktivieren oder sie muss das Ereignis "dataDirty" von igGridUpdating verarbeiten und False zurückgeben. Bei der Verarbeitung dieses Ereignisses kann die Anwendung auch "commit()" Daten in igGrid durchführen.',
			recordOrPropertyNotFoundException: 'Der angegebene Datensatz oder die angegebene Eigenschaft wurde nicht gefunden. Überprüfen Sie die Kriterien für Ihre Suche und passen Sie sie, wenn nötig, an.',
			rowEditDialogCaptionLabel: 'Zeilendaten bearbeiten',
			rowUpdatingNotSupportedWithColumnVirtualization: 'Aktualisierung mit editMode: "row" erfordert eine andere Konfiguration. Spalte Virtualisierung sollte deaktiviert sein.',
			excelNavigationNotSupportedWithCurrentEditMode: 'ExcelNavigation erfordert eine andere Konfiguration. editMode sollte auf "cell" oder "row" eingestellt werden.',
			columnNotFound: "Der angegebene Spaltenschlüssel wurde nicht in der sichtbaren Spaltenauflistung gefunden oder der angegebene Index lag außerhalb des zulässigen Bereichs.",
			rowOrColumnSpecifiedOutOfView: "Das Bearbeiten der angegebenen Reihe oder Spalte ist momentan nicht möglich. Es sollte auf der aktuellen Seite und im Virtualisierungsrahmen ersichtlich sein.",
			editingInProgress: "Eine Reihe oder Zelle wird gerade bearbeitet. Ein anderer Aktualisierungsprozess kann nicht starten, bevor die aktuelle Bearbeitung beendet ist.",
			undefinedCellValue: 'Nicht definiert, kann nicht als Zellenwert festgelegt werden.',
			addChildTooltip: 'Tochterzeile hinzufügen',
			multiRowGridNotSupportedWithCurrentEditMode: "Wenn mehrzeiliges Layout für das Raster aktiviert ist, wird lediglich der Dialogbearbeitungsmodus unterstützt.",
			virtualizationNotSupportedWithoutAutoCommit: "Die Aktivierung von Aktualisierung und Virtualisierung wird nicht unterstützt, wenn autoCommit auf Falsch festgelegt ist. Bitte aktivieren Sie die Option autoCommit des Rasters."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.de.CellMerging = {
		optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
		mergeStrategyNotAFunction: "Die angegebene mergeStrategy wird nicht als gültiger vordefinierter Wert erkannt oder eine Funktion mit diesem Namen wird nicht gefunden."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};

	$.ig.locale.de.ColumnMoving = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			movingDialogButtonApplyText: 'Übernehmen',
			movingDialogButtonCancelText: 'Abbrechen',
			movingDialogCaptionButtonDesc: 'Nach unten verschieben',
			movingDialogCaptionButtonAsc: 'Nach oben verschieben',
			movingDialogCaptionText: 'Spalten verschieben',
			movingDialogDisplayText: 'Spalten verschieben',
			movingDialogDropTooltipText: "Hierher verschieben",
			movingDialogCloseButtonTitle: 'Verschiebungsdialog schließen',
			dropDownMoveLeftText: 'Nach links verschieben',
			dropDownMoveRightText: 'Nach rechts verschieben',
			dropDownMoveFirstText: 'Erste verschieben',
			dropDownMoveLastText: 'Letzte verschieben',
			featureChooserNotReferenced: "Featureauswahl-Skript ist nicht referenziert. Um den Erhalt dieser Fehlermeldung zu vermeiden, schließen Sie bitte die Datei ig.ui.grid.featurechooser.js ein oder verwenden Sie das Ladeprogramm oder eine der kombinierten Skript-Dateien.",
			movingToolTipMove: 'Verschieben',
			featureChooserSubmenuText: 'Verschieben',
			columnVirtualizationEnabled: "Das Verschieben von Spalten erfordert eine andere Virtualisierungskonfiguration. Verwenden Sie rowVirtualization oder stellen Sie den virtualizationMode auf 'continuous'."
	};
	
	$.ig.ColumnFixing = $.ig.ColumnFixing || {};

	$.ig.locale.de.ColumnFixing = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			headerFixButtonText: 'Klicken, um diese Spalte zu binden',
			headerUnfixButtonText: 'Klicken, um diese Spalte zu lösen',
			featureChooserTextFixedColumn: 'Spalte befestigen',
			featureChooserTextUnfixedColumn: 'Spalte lösen',
			groupByNotSupported: 'igGridGroupBy wird nicht von ColumnFixing unterstützt',
			virtualizationNotSupported: 'Die Optionsvirtualisierung des Rasters ermöglicht die Virtualisierung von Zeilen und Spalten. Bei ColumnFixing wird die Spaltenvirtualisierung nicht unterstützt. Bitte aktivieren Sie die Option rowVirtualization des Rasters',
			columnVirtualizationNotSupported: 'Bei ColumnFixing wird die Spaltenvirtualisierung nicht unterstützt',
			columnMovingNotSupported: 'igGridColumnMoving wird nicht von ColumnFixing unterstützt',
			hidingNotSupported: 'igGridHiding wird nicht von ColumnFixing unterstützt',
			hierarchicalGridNotSupported: 'igHierarchicalGrid wird nicht von ColumnFixing unterstützt',
			responsiveNotSupported: 'igGridResponsive wird nicht von ColumnFixing unterstützt',
			noGridWidthNotSupported: 'ColumnFixing erfordert eine andere Konfiguration. Die Rasterbreite muss entweder als Prozentsatz oder als Pixelanzahl eingestellt werden.',
			gridHeightInPercentageNotSupported: 'ColumnFixing erfordert eine andere Konfiguration. Die Rasterhöhe muss in Pixeln eingestellt werden.',
			defaultColumnWidthInPercentageNotSupported: "Bei der Verwendung von ColumnFixing wird die standardmäßige Spaltenbreite in Prozent nicht unterstützt",
			columnsWidthShouldBeSetInPixels: 'ColumnFixing erfordert eine andere Spaltenbreiten-Konfiguration. Die Spaltenbreite mit Schlüssel {key} sollte in Pixeln eingestellt sein.',
			unboundColumnsNotSupported: 'Bei ungebundenen Spalten wird ColumnFixing nicht unterstützt',
			excelNavigationNotSupportedWithCurrentEditMode: "Der Excel-Navigationsmodus wird nur für die Modi zur Bearbeitung der Zellen und der Zeilen unterstützt. Um diesen Fehler zu verhindern deaktivieren Sie excelNavigationMode oder stellen Sie den editMode auf Zelle oder Zeile ein.",
			initialFixingNotApplied: 'Das anfängliche Fixieren konnte bei der Spalte mit folgendem Schlüssel nicht angewendet werden: {0}. Grund: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Falscher Wert für Option Rasterbreite. Wenn fixierte Spalten vorliegen, muss die Breite des sichtbaren Bereichs nicht fixierter Spalten größer als oder gleich dem Wert für minimalVisibleAreaWidth sein.',
			noneError: 'Kein Fehler',
			notValidIdentifierError: 'Es gibt keine Spalte mit dem angegebenen Bezeichner',
			fixingRefusedError: 'Das Fixieren wird verweigert, da es nur EINE sichtbare gelöste Spalte gibt',
			fixingRefusedMinVisibleAreaWidthError: 'Aufgrund der Mindestbreite des sichtbaren Bereichs für gelöste Spalten ist das Fixieren der Spalte nicht erlaubt',
			alreadyHiddenError: 'Sie versuchen, eine ausgeblendete Spalte zu fixieren oder zu lösen',
			alreadyUnfixedError: 'Die Spalte, die Sie lösen wollen, ist bereits gelöst',
			alreadyFixedError: 'Die Spalte, die Sie fixieren wollen, ist bereits fixiert',
			unfixingRefusedError: 'Das Lösen wird verweigert, da es nur eine sichtbare fixierte Spalte und mindestens eine ausgeblendete fixierte Spalte gibt.',
			targetNotFoundError: 'Zielspalte mit Schlüssel {key} konnte nicht gefunden werden. Überprüfen Sie den Schlüssel, der für die Suche verwendet wurde, und passen Sie ihn, wenn nötig, an.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.de.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			loadMoreDataButtonText: 'Mehr Daten laden',
			appendRowsOnDemandRequiresHeight: 'Die Funktion AppendRowsOnDemand erfordert Höhe',
			groupByNotSupported: 'igGridGroupBy wird nicht mit AppendRowsOnDemand unterstützt',
			pagingNotSupported: 'igGridPaging wird nicht mit AppendRowsOnDemand unterstützt',
			cellMergingNotSupported: 'igGridCellMerging wird nicht mit AppendRowsOnDemand unterstützt',
			virtualizationNotSupported: 'Virtualisierung wird nicht mit AppendRowsOnDemand unterstützt'
		};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.de.igGridResponsive = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			fixedVirualizationNotSupported: 'Bei der fixierten Virtualisierung wird igGridResponsive nicht unterstützt'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.de.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} kann nach der Initialisierung nicht bearbeitet werden. Ihr Wert sollte während der Initialisierung festgelegt werden.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Bei columnVirtualization wird die Funktion für mehrspaltige Kopfzeilen nicht unterstützt',
			cannotExpandMultiColumnHeader: "Multi-Column header exceeds the maximum allowed fixed area width and therefore cannot be expanded",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'Es sollte mindestens eine Spalte angezeigt werden, wenn Sie mehrzeilige Kopfzeilen erweitern oder reduzieren.',
			collapsedColumnIconTooltip: "Erweitern",
			expandedColumnIconTooltip: "Reduzieren"
	};

	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.de.Grid;
	$.ig.GridFeatureChooser.locale = $.ig.GridFeatureChooser.locale || $.ig.locale.de.GridFeatureChooser;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.de.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.de.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.de.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.de.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.de.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.de.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.de.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.de.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.de.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.de.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.de.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.de.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.de.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.de.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.de.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.de.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.de.HierarchicalGrid;
	return $.ig.locale.de;
}));// REMOVE_FROM_COMBINED_FILES
