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
	$.ig.locale.cs = $.ig.locale.cs || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.cs.Grid = {
			noSuchWidget: "{featureName} nebyl rozpoznán. Ověřte, zda taková funkce existuje a zda je pravopis správný.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns je povoleno, ale ve zdroji dat nejsou žádné záznamy. Načtěte zdroj dat se záznamy, abyste mohli určit sloupce.",
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			optionChangeNotScrollingGrid: "{optionName} nelze po inicializaci upravit, protože se vaše mřížka zpočátku neposouvá a bude vyžadováno úplné opětovné vykreslení. {optionName} nelze po inicializaci upravit",
			widthChangeFromPixelsToPercentagesNotSupported: "Nelze dynamicky měnit šířku možnosti mřížky z pixelů na procenta.",
			widthChangeFromPercentagesToPixelsNotSupported: "Šířku mřížky nelze dynamicky změnit z procent na pixely.",
			noPrimaryKeyDefined: "Pro mřížku není definován žádný primární klíč. Definujte primární klíč, abyste mohli používat funkce, jako je úprava mřížky.",
			indexOutOfRange: "Zadaný index řádku je mimo rozsah. Je třeba uvést index řádků mezi 0 a {max}",
			noSuchColumnDefined: "Zadaný klíč sloupce je neplatný. Je třeba zadat klíč sloupce, který odpovídá klíči jednoho z definovaných sloupců mřížky.",
			columnIndexOutOfRange: "Zadaný index sloupce je mimo rozsah. Je třeba uvést index sloupce mezi 0 a {max}",
			recordNotFound: "V datovém zobrazení nebyl nalezen záznam s ID {id}. Ověřte ID použité pro vyhledávání a v případě potřeby jej upravte.",
			columnNotFound: "Sloupec s klíčem {key} nebyl nalezen. Ověřte klíč použitý pro vyhledávání a v případě potřeby jej upravte.",
			colPrefix: "Sloupec ",
			columnVirtualizationRequiresWidth: "Virtualizace a columnVirtualization vyžadují nastavení sady mřížky nebo jejích sloupců. Zadejte hodnotu pro šířku mřížky, defaultColumnWidth nebo šířku každého sloupce.",
			virtualizationRequiresHeight: "Virtualizace vyžaduje nastavení výšky mřížky. Měla by být uvedena hodnota výšky mřížky.",
			colVirtualizationDenied: "columnVirtualization vyžaduje jiné nastavení virtualizationMode. virtualizationMode by měl být nastaven na 'fixed'.",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns je zakázáno a pro mřížku nejsou definovány žádné sloupce. Povolte autoGenerateColumns nebo sloupce zadejte ručně.",
			//templatingEnabledButNoTemplate: "Povolení jQueryTemplating funguje, pouze když je definována šablona. Šablona by měla být nastavena pomocí možnosti rowTemplate.",
			expandTooltip: "Rozbalte řádek",
			collapseTooltip: "Sbalit řádek",
			movingNotAllowedOrIncompatible: "Zadaný sloupec nelze přesunout. Ověřte, že takový sloupec existuje a jeho koncová poloha by rozložení sloupce nerozbila.",
			allColumnsHiddenOnInitialization: "Během inicializace nelze skrýt všechny sloupce. Alespoň jeden sloupec by měl být nakonfigurován jako viditelný.",
			virtualizationNotSupportedWithAutoSizeCols: "Virtualizace vyžaduje jinou konfiguraci šířky sloupce než '*'. Šířka sloupce by měla být nastavena jako číslo v pixelech.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Virtualizace sloupců vyžaduje jinou konfiguraci šířky mřížky. Šířka sloupce by měla být nastavena jako číslo v pixelech.",
			mixedWidthsNotSupported: "Všechny sloupce musí mít nastavenu stejnou šířku. Nastavte všechny šířky sloupců buď jako procenta, nebo jako počet v pixelech.",
			multiRowLayoutColumnError: "Sloupec s klíčem: {key1} nelze přidat do víceřádkového rozvržení, protože jeho místo v rozvržení již zaujal sloupec s klíčem: {key2}.",
			multiRowLayoutNotComplete: "Víceřádkové rozložení není kompletní. Definice sloupce vytvoří rozložení, které má prázdné mezery a nelze jej správně vykreslit.",
			multiRowLayoutMixedWidths: "Smíšené šířky (procenta a pixely) nejsou ve víceřádkovém rozvržení podporovány. Definujte prosím všechny šířky sloupců v pixelech nebo procentech. ",
			multiRowLayoutHidingNotSupported: "Víceřádkové rozložení nepodporuje skryté sloupce. Odeberte skryté sloupce z definic sloupců.",
			scrollableGridAreaNotVisible: "Opravené oblasti záhlaví a zápatí jsou větší než dostupná výška mřížky. Posuvná oblast není viditelná. Nastavte prosím větší výšku mřížky.",
			featureNotSupportedWithMRL: "Funkce {featureName} není u víceřádkového rozvržení podporována. Odeberte funkci ze seznamu funkcí.",
			editorTypeCannotBeDetermined: 'Aktualizace neměla dostatek informací ke správnému určení typu editoru, který se má použít pro sloupec: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.cs.HierarchicalGrid = {
		noPrimaryKey: "igHierarchicalGrid vyžaduje, aby byl definován primární klíč. Je třeba zadat primární klíč.",
		expandTooltip: "Rozbalte řádek",
		collapseTooltip: "Sbalit řádek"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.cs.GridFeatureChooser = {
		featureChooserTooltip: "Výběr funkcí"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.cs.GridFiltering = {
		    optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			startsWithNullText: "Začíná s...",
			endsWithNullText: "Končí s...",
			containsNullText: "Obsahuje ...",
			doesNotContainNullText: "Neobsahuje...",
			equalsNullText: "Se rovná...",
			doesNotEqualNullText: "Nerovná se...",
			greaterThanNullText: "Větší než...",
			lessThanNullText: "Méně než...",
			greaterThanOrEqualToNullText: "Větší nebo rovno ...",
			lessThanOrEqualToNullText: "Méně než nebo rovno ...",
			onNullText: "V…",
			notOnNullText: "Nikoli v…",
			afterNullText: "Po",
			beforeNullText: "Před",
			emptyNullText: "Prázdný",
			notEmptyNullText: "Není prázdný",
			nullNullText: "Nula",
			notNullNullText: "Nenulový",
			emptyLabel: "Prázdný",
			notEmptyLabel: "Není prázdný",
			nullLabel: "Nula",
			notNullLabel: "Nenulový",
			startsWithLabel: "Začíná s",
			endsWithLabel: "Končí s",
			containsLabel: "Obsahuje",
			doesNotContainLabel: "Neobsahuje",
			equalsLabel: "Se rovná",
			doesNotEqualLabel: "Nerovná se",
			greaterThanLabel: "Větší než",
			lessThanLabel: "Méně než",
			greaterThanOrEqualToLabel: "Větší nebo rovno",
			lessThanOrEqualToLabel: "Méně než nebo rovno",
			trueLabel: "True",
			falseLabel: "False",
			afterLabel: "Po",
			beforeLabel: "Před",
			todayLabel: "Dnes",
			yesterdayLabel: "Včera",
			thisMonthLabel: "Tento měsíc",
			lastMonthLabel: "Minulý měsíc",
			nextMonthLabel: "Příští měsíc",
			thisYearLabel: "Tento rok",
			lastYearLabel: "Minulý rok",
			nextYearLabel: "Příští rok",
			atLabel: "Na",
			atNullText: "Na...",
			notAtLabel: "Ne v",
			notAtNullText: "Ne v ...",
			atBeforeLabel: "V nebo dříve",
			atBeforeNullText: "V nebo dříve ...",
			atAfterLabel: "V nebo po",
			atAfterNullText: "V nebo po ...",
			clearLabel: "Vymazat filtr",
			noFilterLabel: "Ne",
			onLabel: "Na",
			notOnLabel: "Ne na",
			advancedButtonLabel: "Pokročilý",
			filterDialogCaptionLabel: "Pokročilý filtr",
			filterDialogConditionLabel1: "Zobrazit shodu záznamů ",
			filterDialogConditionLabel2: " následujících kritérií",
			filterDialogConditionDropDownLabel: "Podmínka filtrování",
			filterDialogOkLabel: "Vyhledávání",
			filterDialogCancelLabel: "Zrušení",
			filterDialogAnyLabel: "ŽÁDNÝ",
			filterDialogAllLabel: "VŠECHNO",
			filterDialogAddLabel: "Přidat",
			filterDialogErrorLabel: "Dosáhli jste maximálního počtu podporovaných filtrů.",
			filterDialogCloseLabel: "Zavřít dialogové okno filtrování",
			filterSummaryTitleLabel: "Výsledky vyhledávání",
			filterSummaryTemplate: "${matches} odpovídajícím záznamům",
			filterDialogClearAllLabel: "Vymazat vše",
			filterEditorLabel: "Filtrování editoru ${editorType} pro sloupec ${columnName}",
			tooltipTemplate: "Použit filtr ${condition}",
			dropDownButtonLabel: "Přepnout rozevírací nabídku filtrování",
			advancedFilterButtonLabel: "Otevřít pokročilé dialogové okno filtru",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Skrýt filtr",
			featureChooserTextHide: "Zobrazit filtr",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Pokročilý filtr",
			virtualizationSimpleFilteringNotAllowed: "Virtualizace sloupců vyžaduje jiný typ filtrování. Nastavte režim filtrování na 'advanced' nebo deaktivujte advancedModeEditorsVisible.",
			multiRowLayoutSimpleFilteringNotAllowed: "Víceřádkové rozložení vyžaduje jiný typ filtrování. Nastavit režim filtrování na 'advanced'",
			featureChooserNotReferenced: "Chybí odkaz na výběr funkcí. Zahrňte do svého projektu soubor infragistics.ui.grid.featurechooser.js, použijte zavaděč nebo některý z kombinovaných souborů skriptu.",
			conditionListLengthCannotBeZero: "Pole conditionList v columnSettings je prázdné. Mělo by být poskytnuto vhodné pole pro conditionList.",
			conditionNotValidForColumnType: "Podmínka '{0}' není pro aktuální konfiguraci platná. Mělo by být nahrazeno podmínkou vhodnou pro typ sloupce {1}",
			defaultConditionContainsInvalidCondition: "defaultExpression pro sloupec '{0}' obsahuje podmínku, která není povolena. Mělo by být nahrazeno podmínkou vhodnou pro typ sloupce {0}",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "Výchozí podmínka nastavená ve sloupci Nastavení pro sloupec '{0}' není z výchozí (nebo vlastních podmínek) nebo není dostupná v poli conditionList v sadě columnSettins. Použijte platnou podmínku."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.cs.GridGroupBy = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			emptyGroupByAreaContent: "Přetáhněte sem sloupec nebo {0} seskupte podle",
			emptyGroupByAreaContentSelectColumns: "vyberte sloupce",
			emptyGroupByAreaContentSelectColumnsCaption: "vyberte sloupce",
			expandTooltip: "Rozbalte seskupený řádek",
			collapseTooltip: "Sbalit seskupený řádek",
			removeButtonTooltip: "Odebrat seskupený sloupec",
			modalDialogCaptionButtonDesc: "Řadit vzestupně",
			modalDialogCaptionButtonAsc: "Řadit sestupně",
			modalDialogCaptionButtonUngroup: "Oddělit",
			modalDialogGroupByButtonText: "Skupina vytvořená",
			modalDialogCaptionText: 'Přidat do skupiny podle',
			modalDialogDropDownLabel: 'Zobrazeno:',
			modalDialogClearAllButtonLabel: 'Vymazat vše',
			modalDialogRootLevelHierarchicalGrid: 'Vykořenit',
			modalDialogDropDownButtonCaption: "Zobrazit/Skrýt",
			modalDialogButtonApplyText: 'Aplikovat',
			modalDialogButtonCancelText: 'Zrušení',
			fixedVirualizationNotSupported: "Seskupit podle vyžaduje další nastavení virtualizace. virtualizationMode by měl být nastaven na 'continuous'.",
			summaryRowTitle: 'Řádek shrnutí seskupení',
			summaryIconTitle: "Souhrn pro {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.cs.GridHiding = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			columnChooserDisplayText: "Výběr sloupců",
			hiddenColumnIndicatorTooltipText: "Skryté sloupce",
			columnHideText: "Skrýt",
			columnChooserCaptionLabel: "Výběr sloupců",
			//columnChooserCheckboxesHeader: "Pohled",
			//columnChooserColumnsHeader: "Sloupec",
			columnChooserCloseButtonTooltip: "Zavřít",
			hideColumnIconTooltip: "Skrýt",
			featureChooserNotReferenced: "Chybí odkaz na výběr funkcí. Zahrňte do svého projektu soubor infragistics.ui.grid.featurechooser.js nebo použijte jeden z kombinovaných souborů skriptu.",
			columnChooserShowText: "Ukázat",
			columnChooserHideText: "Skrýt",
			columnChooserResetButtonLabel: "Resetovat",
			columnChooserButtonApplyText: 'Aplikovat',
			columnChooserButtonCancelText: 'Zrušení'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.cs.GridResizing = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			noSuchVisibleColumn: "Pro zadaný klíč neexistuje žádný viditelný sloupec. Před pokusem o změnu velikosti by měla být na sloupci použita metoda showColumn().",
			resizingAndFixedVirtualizationNotSupported: "Změna velikosti sloupců vyžaduje jiné nastavení virtualizace. Použijte rowVirtualization a nastavte virtualizationMode na 'continuous'."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.cs.GridPaging = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			pageSizeDropDownLabel: "Ukázat ",
			pageSizeDropDownTrailingLabel: "evidence",
			//pageSizeDropDownTemplate: "Zobrazit záznamy ${dropdown}",
			nextPageLabelText: "další",
			prevPageLabelText: "Předchozí",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "Str",
			currentPageDropDownTrailingLabel: "z ${count}",
			//currentPageDropDownTemplate: "Pg ${dropdown} z ${count}",
			currentPageDropDownTooltip: "Vyberte rejstřík stránek",
			pageSizeDropDownTooltip: "Vyberte počet záznamů na stránku",
			pagerRecordsLabelTooltip: "Rozsah aktuálních záznamů",
			prevPageTooltip: "Předchozí stránka",
			nextPageTooltip: "Další strana",
			firstPageTooltip: "První strana",
			lastPageTooltip: "Poslední strana",
			pageTooltipFormat: "Stránka ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} z ${recordCount} záznamů",
			invalidPageIndex: "Zadaný index stránky není platný. Poskytněte index stránky, který je větší nebo roven 0 a menší než celkový počet stránek."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.cs.GridSelection = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			persistenceImpossible: "Trvalý výběr vyžaduje jinou konfiguraci. Možnost primárního klíče mřížky by měla být nakonfigurována."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.cs.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			selectionNotLoaded: "igGridSelection nebyl inicializován. Pro mřížku by měl být povolen výběr.",
			columnVirtualizationEnabled: "Selektory řádků vyžadují jiné nastavení virtualizace. Použijte rowVirtualization nebo nastavte virtualizationMode na 'continuous'.",
			selectedRecordsText: "Vybrali jste záznamy ${checked}.",
			deselectedRecordsText: "Zrušili jste výběr ${unchecked} záznamů.",
			selectAllText: "Vyberte všechny záznamy ${totalRecordsCount}",
			deselectAllText: "Zrušte výběr všech záznamů ${totalRecordsCount}",
			requireSelectionWithCheckboxes: "Výběr je vyžadován, pokud jsou povolena zaškrtávací políčka"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.cs.GridSorting = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			sortedColumnTooltip: 'Seřazeno ${direction}',
			unsortedColumnTooltip: 'Řadit sloupec',
			ascending: 'vzestupně',
			descending: 'klesající',
			modalDialogSortByButtonText: 'Seřazeno podle',
			modalDialogResetButton: "Resetovat",
			modalDialogCaptionButtonDesc: "Kliknutím seřadíte sestupně",
			modalDialogCaptionButtonAsc: "Kliknutím seřadíte vzestupně",
			modalDialogCaptionButtonUnsort: "Kliknutím odeberete řazení",
			featureChooserText: "Řadit na více",
			modalDialogCaptionText: "Řadit na více",
			modalDialogButtonApplyText: 'Aplikovat',
			modalDialogButtonCancelText: 'Zrušení',
			sortingHiddenColumnNotSupport: 'Zadaný sloupec nelze řadit, protože je skrytý. Než se pokusíte jej seřadit, použijte na něj metodu showColumn().',
			featureChooserSortAsc: 'Řadit vzestupně',
			featureChooserSortDesc: 'Řadit sestupně'
			//modalDialogButtonSlideCaption: "Kliknutím zobrazíte/skryjete seřazené sloupce"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.cs.GridSummaries = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			featureChooserText: "Skrýt shrnutí",
			featureChooserTextHide: "Zobrazit souhrny",
			dialogButtonOKText: 'OK',
			dialogButtonCancelText: 'Zrušení',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Zobrazit/skrýt souhrny',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Počet',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Max',
			defaultSummaryRowDisplayLabelSum: 'Součet',
			defaultSummaryRowDisplayLabelAvg: 'Prům',
			defaultSummaryRowDisplayLabelCustom: 'Zvyk',
			calculateSummaryColumnKeyNotSpecified: "Klíč sloupce chybí. Pro výpočet souhrnů je třeba zadat klíč sloupce.",
			featureChooserNotReferenced: "Chybí odkaz na výběr funkcí. Zahrňte do svého projektu soubor infragistics.ui.grid.featurechooser.js nebo použijte jeden z kombinovaných souborů skriptu."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.cs.GridUpdating = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			doneLabel: 'Hotovo',
			doneTooltip: 'Zastavte úpravy a aktualizace',
			cancelLabel: 'Zrušení',
			cancelTooltip: 'Zastavte úpravy bez aktualizace',
			addRowLabel: 'Přidat nový řádek',
			addRowTooltip: 'Začněte přidávat nový řádek',
			deleteRowLabel: 'Smazat řádek',
			deleteRowTooltip: 'Smazat řádek',
			igTextEditorException: 'V současné době není možné aktualizovat sloupcové řetězce v mřížce. ui.igTextEditor by měl být načten jako první.',
			igNumericEditorException: 'V současné době není možné aktualizovat číselné sloupce v mřížce. ui.igNumericEditor by měl být načten jako první.',
			igCheckboxEditorException: 'V současné době není možné aktualizovat sloupce zaškrtávacích políček v mřížce. Nejprve by se měl načíst ui.igCheckboxEditor.',
			igCurrencyEditorException: 'V současné době není možné v mřížce aktualizovat číselné sloupce s formátem měny. ui.igCurrencyEditor by měl být načten jako první.',
			igPercentEditorException: 'V současné době není možné aktualizovat číselné sloupce s formátem procent v mřížce. ui.igPercentEditor by měl být načten jako první.',
			igDateEditorException: 'V současné době není možné aktualizovat sloupce data v mřížce. ui.igDateEditor by měl být načten jako první.',
			igDatePickerException: 'V současné době není možné aktualizovat sloupce data v mřížce. ui.igDatePicker by měl být načten jako první.',
			igTimePickerException: 'V současné době není možné aktualizovat sloupce data v mřížce. ui.igTimePicker by měl být načten jako první.',
			igComboException: 'V současné době není možné použít kombinaci v mřížce. ui.igCombo by měl být načten jako první.',
			igRatingException: 'V současné době není možné použít igRating jako editor v mřížce. ui.igRating by měl být načten jako první.',
			igValidatorException: 'V současné době není možné podporovat ověřování pomocí možností definovaných v igGridUpdating. ui.igValidator by měl být načten jako první.',
			noPrimaryKeyException: 'Aby bylo možné podporovat operace aktualizace po odstranění řádku, aplikace by měla definovat primaryKey v možnostech igGrid.',
			hiddenColumnValidationException: 'Nelze upravit řádek, který má skrytý sloupec s povoleným ověřením.',
			dataDirtyException: 'Grid má nevyřízené transakce, které mohou ovlivnit vykreslování dat. Aby se zabránilo výjimce, aplikace může povolit možnost autoCommit igGrid, nebo by měla zpracovat událost dataDirty igGridUpdating a vrátit false. Při zpracování této události může aplikace také provádět commit() data v igGrid.',
			recordOrPropertyNotFoundException: 'Zadaný záznam nebo vlastnost nebyla nalezena. Ověřte kritéria pro vyhledávání a v případě potřeby je upravte.',
			rowUpdatingNotSupportedWithColumnVirtualization: 'Aktualizace pomocí editMode: "row" vyžaduje jinou konfiguraci. columnVirtualization by měl být deaktivován.',
			rowEditDialogCaptionLabel: 'Upravte data řádku',
			excelNavigationNotSupportedWithCurrentEditMode: "Navigace v Excelu vyžaduje jinou konfiguraci. editMode by měl být nastaven na 'cell' nebo 'row'",
			columnNotFound: "Klíč zadaného sloupce nebyl nalezen v kolekci viditelných sloupců nebo zadaný index byl mimo rozsah.",
			rowOrColumnSpecifiedOutOfView: "Úpravy zadaného řádku nebo sloupce aktuálně nejsou možné. Mělo by být v zobrazení na aktuální stránce a rámci virtualizace.",
			editingInProgress: "Řádek nebo buňka se právě upravují. Další postup aktualizace nelze spustit, dokud není dokončena aktuální úprava.",
			undefinedCellValue: 'Nedefinováno nelze nastavit jako hodnotu buňky.',
			addChildTooltip: 'Přidejte podřízený řádek',
			multiRowGridNotSupportedWithCurrentEditMode: "Pokud má mřížka povoleno víceřádkové rozložení, je podporován pouze režim úprav dialogu.",
			virtualizationNotSupportedWithoutAutoCommit: " Povolení aktualizace a virtualizace, když je funkce autoCommit nastavena na hodnotu false, není podporována. Nastavte možnost autoCommit mřížky na true."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.cs.CellMerging = {
		optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
		mergeStrategyNotAFunction: "Zadaná mergeStrategy není rozpoznána jako platná předdefinovaná hodnota nebo nebyla nalezena funkce s tímto názvem."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.cs.ColumnMoving = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			movingDialogButtonApplyText: 'Aplikovat',
			movingDialogButtonCancelText: 'Zrušení',
			movingDialogCaptionButtonDesc: 'Posunout dolů',
			movingDialogCaptionButtonAsc: 'Posuňte se nahoru',
			movingDialogCaptionText: 'Přesunout sloupce',
			movingDialogDisplayText: 'Přesunout sloupce',
			movingDialogDropTooltipText: "Pojď sem",
			movingDialogCloseButtonTitle: 'Zavřít pohybující se dialog',
			dropDownMoveLeftText: 'Pohyb doleva',
			dropDownMoveRightText: 'Pohyb vpravo',
			dropDownMoveFirstText: 'Nejprve se pohněte',
			dropDownMoveLastText: 'Přesunout poslední',
			featureChooserNotReferenced: 'Chybí odkaz na výběr funkcí. Zahrňte do svého projektu soubor infragistics.ui.grid.featurechooser.js nebo použijte jeden z kombinovaných souborů skriptu.',
			movingToolTipMove: 'Hýbat se',
			featureChooserSubmenuText: 'Přesunout do',
			columnVirtualizationEnabled: "Přesouvání sloupců vyžaduje jiné nastavení virtualizace. Použijte rowVirtualization nebo nastavte virtualizationMode na 'continuous'."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.cs.ColumnFixing = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			headerFixButtonText: 'Opravte tento sloupec',
			headerUnfixButtonText: 'Odpojit tento sloupec',
			featureChooserTextFixedColumn: 'Opravit sloupec',
			featureChooserTextUnfixedColumn: 'Odinstalovat sloupec',
			groupByNotSupported: 'Oprava sloupce vyžaduje jinou konfiguraci. Funkce seskupit podle by měla být zakázána.',
			virtualizationNotSupported: 'Oprava sloupců vyžaduje jiné nastavení virtualizace. místo toho by měla být použita rowVirtualization.',
			columnVirtualizationNotSupported: 'Oprava sloupců vyžaduje jiné nastavení virtualizace. columnVirtualization by měl být deaktivován.',
			columnMovingNotSupported: 'Oprava sloupce vyžaduje jinou konfiguraci. Pohyb sloupců by měl být deaktivován.',
			hidingNotSupported: 'Oprava sloupce vyžaduje jinou konfiguraci. Funkce skrytí by měla být deaktivována.',
			hierarchicalGridNotSupported: 'igHierarchicalGrid nepodporuje upevňování sloupců. Oprava sloupců by měla být deaktivována.',
			responsiveNotSupported: 'Oprava sloupce vyžaduje jinou konfiguraci. Responzivní funkce by měla být deaktivována.',
			noGridWidthNotSupported: 'Oprava sloupce vyžaduje jinou konfiguraci. Šířka mřížky by měla být nastavena jako procenta nebo jako číslo v pixelech.',
			gridHeightInPercentageNotSupported: 'Oprava sloupce vyžaduje jinou konfiguraci. Výška mřížky by měla být nastavena v pixelech.',
			defaultColumnWidthInPercentageNotSupported: "Oprava sloupce vyžaduje jinou konfiguraci. Výchozí šířka sloupce by měla být nastavena jako číslo v pixelech.",
			columnsWidthShouldBeSetInPixels: 'Oprava sloupce vyžaduje jiné nastavení šířky sloupce. Šířka sloupce s klíčem {key} by měla být nastavena v pixelech.',
			unboundColumnsNotSupported: 'Oprava sloupce vyžaduje jinou konfiguraci. Nevázané sloupce by měly být zakázány.',
			excelNavigationNotSupportedWithCurrentEditMode: "Navigace v Excelu vyžaduje jinou konfiguraci. editMode by měl být nastaven na 'cell' nebo 'row'.",
			initialFixingNotApplied: 'Počáteční opravu nebylo možné použít pro sloupec s klíčem: {0}. Důvod: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Nesprávná hodnota pro šířku mřížky možnosti. Pokud existují pevné sloupce, šířka viditelné oblasti nefixovaných sloupců by měla být větší nebo rovna hodnotě minimalVisibleAreaWidth.',
			noneError: 'Vaše konfigurace mřížky je úspěšná!',
			notValidIdentifierError: 'Zadaný klíč sloupce je neplatný. Zadejte klíč sloupce, který odpovídá klíči jednoho z definovaných sloupců mřížky.',
			fixingRefusedError: 'Oprava tohoto sloupce není aktuálně podporována. Uvolněte další viditelný sloupec nebo nejprve použijte metodu showColumn() na skrytém nefixovaném sloupci.',
			fixingRefusedMinVisibleAreaWidthError: 'Tento sloupec nelze opravit. Jeho šířka přesahuje dostupné místo pro upevnění sloupu v mřížce.',
			alreadyHiddenError: 'Oprava/uvolnění tohoto sloupce není momentálně možné. Nejprve by měla být použita metoda showColumn() na sloupci.',
			alreadyUnfixedError: 'Tento sloupec je již nefixovaný.',
			alreadyFixedError: 'Tento sloupec je již opraven.',
			unfixingRefusedError: 'Opravauvolnění tohoto sloupce není momentálně možné. Nejprve by měla být použita m/etoda showColumn() na sloupci.',
			targetNotFoundError: 'Cílový sloupec s klíčem {key} nebyl nalezen. Ověřte klíč použitý pro vyhledávání a v případě potřeby jej upravte.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.cs.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			loadMoreDataButtonText: 'Načíst více dat',
			appendRowsOnDemandRequiresHeight: 'Append Rows On Demand vyžaduje jinou konfiguraci. Výška mřížky by měla být nastavena.',
			groupByNotSupported: 'Append Rows On Demand vyžaduje jinou konfiguraci. Seskupit podle by mělo být deaktivováno.',
			pagingNotSupported: 'Append Rows On Demand vyžaduje jinou konfiguraci. Stránkování by mělo být deaktivováno.',
			cellMergingNotSupported: 'Append Rows On Demand vyžaduje jinou konfiguraci. Sloučení buněk by mělo být zakázáno.',
			virtualizationNotSupported: 'Append Rows On Demand vyžaduje jinou konfiguraci. Virtualizace by měla být deaktivována.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.cs.igGridResponsive = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			fixedVirualizationNotSupported: 'Funkce Responsive vyžaduje jiné nastavení virtualizace. virtualizationMode by měl být nastaven na "spojitý".'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.cs.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} nelze po inicializaci upravit. Jeho hodnota by měla být nastavena během inicializace.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Záhlaví více sloupců vyžadují jinou konfiguraci. columnVirtualization by měl být deaktivován.',
			cannotExpandMultiColumnHeader: "Záhlaví více sloupců přesahuje maximální povolenou šířku pevné oblasti, a proto ji nelze rozbalit",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'Při rozbalení nebo sbalení záhlaví více sloupců by se měl zobrazit alespoň jeden sloupec.',
			collapsedColumnIconTooltip: "Rozšířit",
			expandedColumnIconTooltip: "Kolaps"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.cs.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.cs.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.cs.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.cs.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.cs.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.cs.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.cs.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.cs.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.cs.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.cs.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.cs.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.cs.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.cs.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.cs.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.cs.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.cs.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.cs.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.cs.HierarchicalGrid;
	return $.ig.locale.cs;
}));// REMOVE_FROM_COMBINED_FILES