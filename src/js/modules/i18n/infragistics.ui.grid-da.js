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
	$.ig.locale.da = $.ig.locale.da || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.da.Grid = {
			noSuchWidget: "{featureName} blev ikke genkendt. Kontroller, at en sådan funktion findes, og at stavningen er korrekt.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns er aktiveret, men der er ingen poster i datakilden. Indlæs en datakilde med poster for at kunne bestemme kolonnerne.",
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			optionChangeNotScrollingGrid: "{optionName} kan ikke redigeres efter initialisering, fordi gitteret i første omgang ikke ruller, og der kræves fuld gengengivelse. Denne mulighed skal indstilles under initialiseringen.",
			widthChangeFromPixelsToPercentagesNotSupported: "Gitterets indstillingsbredde kan ikke ændres dynamisk fra pixels til procenter.",
			widthChangeFromPercentagesToPixelsNotSupported: "Gitterets indstillingsbredde kan ikke ændres dynamisk fra procenter til pixels.",
			noPrimaryKeyDefined: "Definer en primær nøgle for at bruge funktioner såsom gitterredigering. Der er ikke defineret nogen primær nøgle til gitteret.",
			indexOutOfRange: "Det angivne rækkeindeks er uden for intervallet. Der skal angives et rækkeindeks mellem 0 og {max}",
			noSuchColumnDefined: "Den angivne kolonnenøgle er ikke gyldig. Der skal angives en kolonnetast, der matcher nøglen til en af de definerede gitterkolonner.",
			columnIndexOutOfRange: "Det angivne kolonneindeks er uden for området. Der skal angives et kolonneindeks mellem 0 og {max}.",
			recordNotFound: "En post med id {id} kunne ikke findes i datavisningen. Bekræft id'et, der blev brugt til søgningen, og juster det om nødvendigt.",
			columnNotFound: "En kolonne med nøgle {key} kunne ikke findes. Bekræft nøglen, der bruges til søgningen, og juster den, hvis det er nødvendigt.",
			colPrefix: "Kolonne ",
			columnVirtualizationRequiresWidth: "Virtualisering og columnVirtualization kræver, at bredden på gitteret eller dets kolonner skal indstilles. Angiv en værdi for gitterbredden, defaultColumnWidth eller bredden af hver kolonne.",
			virtualizationRequiresHeight: "Virtualisering kræver, at højden på gitteret skal indstilles. Der skal angives en værdi for gitterhøjden.",
			colVirtualizationDenied: "columnVirtualization kræver en anden indstilling for virtualizationMode. VirtualizationMode skal indstilles til 'fixed'.",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns er deaktiveret, og der er ikke defineret nogen kolonner til gitteret. Du skal enten aktivere autoGenerateColumns eller angive kolonnerne manuelt.",
			//templatingEnabledButNoTemplate: "Aktivering af jQueryTemplating fungerer kun, når en skabelon er defineret. Skabelonen skal indstilles gennem indstillingen rowTemplate.",
			expandTooltip: "Udvid række",
			collapseTooltip: "Skjul række",
			movingNotAllowedOrIncompatible: "Den angivne kolonne kunne ikke flyttes. Kontroller, at der findes en sådan kolonne, og at dens slutposition ikke ødelægger kolonnens layout.",
			allColumnsHiddenOnInitialization: "Alle kolonner kan ikke skjules under initialiseringen. Mindst en kolonne skal konfigureres som synlig.",
			virtualizationNotSupportedWithAutoSizeCols: "Virtualisering kræver en anden kolonnebreddekonfiguration end '*'. Kolonnebredden skal indstilles som et tal i pixels.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Kolonnevirtualisering kræver en anden konfiguration af gitterbredde. Kolonnebredden skal indstilles som et tal i pixels.",
			mixedWidthsNotSupported: "Alle kolonner skal have deres bredde indstillet på samme måde. Indstil alle kolonnebredder enten som procenter eller som tal i pixels.",
			multiRowLayoutColumnError: "Kolonnen med nøgle: {key1} kunne ikke føjes til Multi-Row Layout, fordi dens plads i layoutet allerede er taget af kolonnen med key: {key2}.",
			multiRowLayoutNotComplete: "Multi-Row Layout er ikke komplet. Kolonnedefinitionen opretter et layout, der har tomme mellemrum og ikke kan gengives korrekt.",
			multiRowLayoutMixedWidths: "Blandede bredder (procent og pixels) understøttes ikke i Multi-Row Layout. Definer venligst alle kolonnebredder i enten pixels eller procent. ",
			multiRowLayoutHidingNotSupported: "Multi-Row Layout understøtter ikke skjulte kolonner. Fjern skjulte kolonner fra kolonnedefinitionerne.",
			scrollableGridAreaNotVisible: "Den indstillede størrelse for sidehoved og sidefod er større end den tilgængelige gitterhøjde. Det rullebare område er ikke synligt. Angiv en større gitterhøjde.",
			featureNotSupportedWithMRL: "{featureName} understøttes ikke med Multi-Row Layout. Fjern funktionen fra funktionslisten.",
			editorTypeCannotBeDetermined: 'Opdatering havde ikke nok information til korrekt at bestemme typen af editor, der skal bruges til kolonne: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.da.HierarchicalGrid = {
		noPrimaryKey: "igHierarchicalGrid kræver, at der defineres en primær nøgle. Der skal oplyses en primær nøgle.",
		expandTooltip: "Udvid række",
		collapseTooltip: "Skjul række"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.da.GridFeatureChooser = {
		featureChooserTooltip: "Funktionsvælger"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.da.GridFiltering = {
		    optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			startsWithNullText: "Starter med ...",
			endsWithNullText: "Ender med ...",
			containsNullText: "Indeholder...",
			doesNotContainNullText: "Indeholder ikke...",
			equalsNullText: "Lig med...",
			doesNotEqualNullText: "Er ikke lig med ...",
			greaterThanNullText: "Større end…",
			lessThanNullText: "Mindre end...",
			greaterThanOrEqualToNullText: "Større end eller lig med ...",
			lessThanOrEqualToNullText: "Mindre end eller lig med ...",
			onNullText: "På...",
			notOnNullText: "Ikke på ...",
			afterNullText: "Efter",
			beforeNullText: "Før",
			emptyNullText: "Tom",
			notEmptyNullText: "Ikke tom",
			nullNullText: "Null",
			notNullNullText: "Ikke null",
			emptyLabel: "Tom",
			notEmptyLabel: "Ikke tom",
			nullLabel: "Null",
			notNullLabel: "Ikke null",
			startsWithLabel: "Starter med",
			endsWithLabel: "Ender med",
			containsLabel: "Indeholder",
			doesNotContainLabel: "Indeholder ikke",
			equalsLabel: "Lig med",
			doesNotEqualLabel: "Er ikke lig med",
			greaterThanLabel: "Større end",
			lessThanLabel: "Mindre end",
			greaterThanOrEqualToLabel: "Større end eller lig med",
			lessThanOrEqualToLabel: "Mindre end eller lig med",
			trueLabel: "True",
			falseLabel: "False",
			afterLabel: "Efter",
			beforeLabel: "Før",
			todayLabel: "I dag",
			yesterdayLabel: "I går",
			thisMonthLabel: "Denne måned",
			lastMonthLabel: "Sidste måned",
			nextMonthLabel: "Næste måned",
			thisYearLabel: "Dette år",
			lastYearLabel: "Sidste år",
			nextYearLabel: "Næste år",
			atLabel: "På",
			atNullText: "På...",
			notAtLabel: "Ikke på",
			notAtNullText: "Ikke på...",
			atBeforeLabel: "På eller før",
			atBeforeNullText: "På eller før ...",
			atAfterLabel: "På eller efter",
			atAfterNullText: "På eller efter ...",
			clearLabel: "Ryd filter",
			noFilterLabel: "Ingen",
			onLabel: "På",
			notOnLabel: "Ikke på",
			advancedButtonLabel: "Avanceret",
			filterDialogCaptionLabel: "Avanceret filter",
			filterDialogConditionLabel1: "Vis poster, der matcher ",
			filterDialogConditionLabel2: " af følgende kriterier",
			filterDialogConditionDropDownLabel: "Filtreringstilstand",
			filterDialogOkLabel: "Søg",
			filterDialogCancelLabel: "Annuller",
			filterDialogAnyLabel: "NOGEN",
			filterDialogAllLabel: "ALLE",
			filterDialogAddLabel: "Tilføj",
			filterDialogErrorLabel: "Du nåede det maksimale antal understøttede filtre.",
			filterDialogCloseLabel: "Luk filtreringsdialog",
			filterSummaryTitleLabel: "Søgeresultater",
			filterSummaryTemplate: "${matches} matchende poster",
			filterDialogClearAllLabel: "Ryd ALT",
			filterEditorLabel: "Filtreringseditor ${editorType} for kolonne ${columnName}",
			tooltipTemplate: "${condition} filter anvendt",
			dropDownButtonLabel: "Skift filtreringsrulleliste",
			advancedFilterButtonLabel: "Åbn avanceret filterdialog",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Skjul filter",
			featureChooserTextHide: "Vis filter",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Avanceret filter",
			virtualizationSimpleFilteringNotAllowed: "Kolonnevirtualisering kræver en anden type filtrering. Indstil filtreringstilstand til 'avanceret' eller deaktiver advancedModeEditorsVisible.",
			multiRowLayoutSimpleFilteringNotAllowed: "Multi-Row Layout kræver en anden type filtrering. Indstil filtreringstilstand til 'advanced'",
			featureChooserNotReferenced: "Der mangler en reference til Feature Chooser. Inkluder infragistics.ui.grid.featurechooser.js i dit projekt, brug en loader eller en af de kombinerede scriptfiler.",
			conditionListLengthCannotBeZero: "Matrixen tilstandsListe i kolonneIndstillinger er tom. Der skal angives et passende matrix til tilstandsListen.",
			conditionNotValidForColumnType: "Tilstanden '{0}' er ikke gyldig for den aktuelle konfiguration. Det skal erstattes med en tilstand, der passer til {1} kolonnetypen.",
			defaultConditionContainsInvalidCondition: "defaultExpression for kolonnen '{0}' indeholder en tilstand, der ikke er tilladt. Det skal erstattes med en tilstand, der passer til {0} kolonnetypen.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "Den oprindelige tilstand, der er angivet i kolonneIndstillinger for kolonnen '{0}', er ikke fra standard (eller brugerdefinerede betingelser) eller er ikke tilgængelig i det conditionList-matrix, der er indstillet i kolonneIndstillinger. Anvend en gyldig tilstand."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.da.GridGroupBy = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			emptyGroupByAreaContent: "Træk en kolonne her eller {0} til Gruppér efter",
			emptyGroupByAreaContentSelectColumns: "vælg kolonner",
			emptyGroupByAreaContentSelectColumnsCaption: "vælg kolonner",
			expandTooltip: "Udvid grupperet række",
			collapseTooltip: "Skjul grupperet række",
			removeButtonTooltip: "Fjern grupperet kolonne",
			modalDialogCaptionButtonDesc: "Sorter stigende",
			modalDialogCaptionButtonAsc: "Sorter faldende",
			modalDialogCaptionButtonUngroup: "Fjern gruppe",
			modalDialogGroupByButtonText: "Gruppér efter",
			modalDialogCaptionText: 'Føj til gruppe efter',
			modalDialogDropDownLabel: 'Viser:',
			modalDialogClearAllButtonLabel: 'Ryd ALT',
			modalDialogRootLevelHierarchicalGrid: 'Rod',
			modalDialogDropDownButtonCaption: "Vis/skjul",
			modalDialogButtonApplyText: 'Anvend',
			modalDialogButtonCancelText: 'Annuller',
			fixedVirualizationNotSupported: "Gruppér Efter kræver en anden virtualiseringsindstilling. VirtualizationMode skal indstilles til 'continuous'.",
			summaryRowTitle: 'Gruppering af oversigtsrække',
			summaryIconTitle: "Oversigt over {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.da.GridHiding = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			columnChooserDisplayText: "Kolonnevælger",
			hiddenColumnIndicatorTooltipText: "Skjulte kolonner",
			columnHideText: "Skjul",
			columnChooserCaptionLabel: "Kolonnevælger",
			//columnChooserCheckboxesHeader: "Se",
			//columnChooserColumnsHeader: "Kolonne",
			columnChooserCloseButtonTooltip: "Luk",
			hideColumnIconTooltip: "Skjul",
			featureChooserNotReferenced: "Der mangler en reference til Feature Chooser. Inkluder infragistics.ui.grid.featurechooser.js i dit projekt, eller brug en af de kombinerede scriptfiler.",
			columnChooserShowText: "Vis",
			columnChooserHideText: "Skjul",
			columnChooserResetButtonLabel: "Nulstil",
			columnChooserButtonApplyText: 'Anvend',
			columnChooserButtonCancelText: 'Annuller'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.da.GridResizing = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			noSuchVisibleColumn: "Der er ingen synlig kolonne for den angivne nøgle. Metoden showColumn() skal bruges i kolonnen, før du prøver at ændre størrelsen på den.",
			resizingAndFixedVirtualizationNotSupported: "Ændring af størrelse på kolonner kræver en anden virtualiseringsindstilling. Brug rowVirtualization og indstil virtualizationMode til 'continuous'."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.da.GridPaging = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			pageSizeDropDownLabel: "Vis ",
			pageSizeDropDownTrailingLabel: "poster",
			//pageSizeDropDownTemplate: "Vis ${dropdown} poster",
			nextPageLabelText: "Næste",
			prevPageLabelText: "Forrige",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "S",
			currentPageDropDownTrailingLabel: "af ${count}",
			//currentPageDropDownTemplate: "S ${dropdown} af ${count}",
			currentPageDropDownTooltip: "Vælg sideindeks",
			pageSizeDropDownTooltip: "Vælg antal poster pr. side",
			pagerRecordsLabelTooltip: "Aktuelt postinterval",
			prevPageTooltip: "Forrige side",
			nextPageTooltip: "Næste side",
			firstPageTooltip: "Første side",
			lastPageTooltip: "Sidste side",
			pageTooltipFormat: "Side ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} af ${recordCount} poster",
			invalidPageIndex: "Det angivne sideindeks er ikke gyldigt. Angiv et sideindeks, der er større end eller lig med 0 og mindre end det samlede antal sider."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.da.GridSelection = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			persistenceImpossible: "Vedvarende markering kræver en anden konfiguration. Den primære nøgleindstilling for gitteret skal konfigureres."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.da.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			selectionNotLoaded: "igGridSelection er ikke initialiseret. Markering skal være aktiveret for gitteret.",
			columnVirtualizationEnabled: "Rækkevælgere kræver en anden virtualiseringsindstilling. Brug rowVirtualization eller indstil virtualizationMode til 'continuous'.",
			selectedRecordsText: "Du har valgt ${checked} poster.",
			deselectedRecordsText: "Du har fravalgt ${unchecked} poster.",
			selectAllText: "Vælg alle ${totalRecordsCount} poster",
			deselectAllText: "Fravælg alle ${totalRecordsCount} poster",
			requireSelectionWithCheckboxes: "Valg kræves, når der er aktiveret afkrydsningsfelter"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.da.GridSorting = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			sortedColumnTooltip: 'Sorteret ${direction}',
			unsortedColumnTooltip: 'Sorter kolonne',
			ascending: 'stigende',
			descending: 'aftagende',
			modalDialogSortByButtonText: 'Sorter efter',
			modalDialogResetButton: "Nulstil",
			modalDialogCaptionButtonDesc: "Klik for at sortere faldende",
			modalDialogCaptionButtonAsc: "Klik for at sortere stigende",
			modalDialogCaptionButtonUnsort: "Klik for at fjerne sortering",
			featureChooserText: "Sorter efter flere",
			modalDialogCaptionText: "Sorter efter flere",
			modalDialogButtonApplyText: 'Anvend',
			modalDialogButtonCancelText: 'Annuller',
			sortingHiddenColumnNotSupport: 'Den angivne kolonne kunne ikke sorteres, fordi den er skjult. Brug metoden showColumn() på den, før du prøver at sortere den.',
			featureChooserSortAsc: 'Sorter stigende',
			featureChooserSortDesc: 'Sorter faldende'
			//modalDialogButtonSlideCaption: "Klik for at vise/skjule sorterede kolonner"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.da.GridSummaries = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			featureChooserText: "Skjul oversigter",
			featureChooserTextHide: "Vis oversigter",
			dialogButtonOKText: 'Okay',
			dialogButtonCancelText: 'Annuller',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Vis/skjul oversigter',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Tæl',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Maks',
			defaultSummaryRowDisplayLabelSum: 'Sum',
			defaultSummaryRowDisplayLabelAvg: 'Gns',
			defaultSummaryRowDisplayLabelCustom: 'Brugerdefinerede',
			calculateSummaryColumnKeyNotSpecified: "Kolonnetast mangler. En kolonnøgle skal angives for at beregne oversigter.",
			featureChooserNotReferenced: "Der mangler en reference til Feature Chooser. Inkluder infragistics.ui.grid.featurechooser.js i dit projekt, eller brug en af de kombinerede scriptfiler."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.da.GridUpdating = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			doneLabel: 'Færdig',
			doneTooltip: 'Stop redigering og opdatering',
			cancelLabel: 'Annuller',
			cancelTooltip: 'Stop redigering uden opdatering',
			addRowLabel: 'Tilføj ny række',
			addRowTooltip: 'Begynd at tilføje en ny række',
			deleteRowLabel: 'Slet række',
			deleteRowTooltip: 'Slet række',
			igTextEditorException: 'Det er i øjeblikket ikke muligt at opdatere strengkolonner i gitteret. ui.igTextEditor skal indlæses først.',
			igNumericEditorException: 'Det er i øjeblikket ikke muligt at opdatere numeriske kolonner i gitteret. ui.igNumericEditor skal indlæses først.',
			igCheckboxEditorException: 'Det er i øjeblikket ikke muligt at opdatere afkrydsningsfelterne i gitteret. ui.igCheckboxEditor skal indlæses først.',
			igCurrencyEditorException: 'Det er i øjeblikket ikke muligt at opdatere numeriske kolonner med valutaformat i gitteret. ui.igCurrencyEditor skal indlæses først.',
			igPercentEditorException: 'Det er i øjeblikket ikke muligt at opdatere numeriske kolonner med procentformat i gitteret. ui.igPercentEditor skal først indlæses.',
			igDateEditorException: 'Det er i øjeblikket ikke muligt at opdatere datakolonner i gitteret. ui.igDateEditor skal indlæses først.',
			igDatePickerException: 'Det er i øjeblikket ikke muligt at opdatere datakolonner i gitteret. ui.igDatePicker skal indlæses først.',
			igTimePickerException: 'Det er i øjeblikket ikke muligt at opdatere datakolonner i gitteret. ui.igTimePicker skal indlæses først.',
			igComboException: 'Det er i øjeblikket ikke muligt at bruge en combo i gitteret. ui.igCombo skal indlæses først.',
			igRatingException: 'Det er i øjeblikket ikke muligt at bruge igRating som editor i nettet. ui.igRating skal indlæses først.',
			igValidatorException: 'Det er i øjeblikket ikke muligt at understøtte validering med de muligheder, der er defineret i igGridUpdating. ui.igValidator skal indlæses først.',
			noPrimaryKeyException: 'For at understøtte opdateringshandlinger, efter at en række er blevet slettet, skal applikationen definere primærnøgle i indstillingerne for igGrid.',
			hiddenColumnValidationException: 'Kan ikke redigere en række, der har en skjult kolonne med aktiveret validering.',
			dataDirtyException: 'Grid har ventende transaktioner, som kan påvirke gengivelse af data. For at forhindre undtagelse kan programmet aktivere autoCommit-indstillingen for igGrid, eller det skal behandle hændelsen DataDirty for igGridUpdating og returnere falsk. Under behandlingen af denne hændelse kan programmet også commit() data i igGrid.',
			recordOrPropertyNotFoundException: 'Den angivne post eller egenskab blev ikke fundet. Bekræft kriterierne for din søgning, og juster dem om nødvendigt.',
			rowUpdatingNotSupportedWithColumnVirtualizaztion: 'Opdatering med editMode: "row" kræver anden konfiguration. columnVirtualization skal deaktiveres.',
			rowEditDialogCaptionLabel: 'Rediger rækkedata',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation kræver en anden konfiguration. editMode skal indstilles til 'cell' eller 'row'",
			columnNotFound: "Den angivne kolonnenøgle blev ikke fundet i den synlige kolonnesamling, eller det angivne indeks var uden for intervallet.",
			rowOrColumnSpecifiedOutOfView: "Redigering af den angivne række eller kolonne er i øjeblikket ikke mulig. Det skal være synligt på den aktuelle side og virtualiseringsrammen.",
			editingInProgress: "En række eller celle redigeres i øjeblikket. En anden opdateringsprocedure kan ikke starte, før den aktuelle redigering er afsluttet.",
			undefinedCellValue: 'Udefineret kan ikke indstilles som en celleværdi.',
			addChildTooltip: 'Tilføj en underordnet række',
			multiRowGridNotSupportedWithCurrentEditMode: "Når gitteret har Multi-Row Layout aktiveret, understøttes kun dialogredigeringstilstand.",
			virtualizationNotSupportedWithoutAutoCommit: " Aktivering af opdatering og virtualisering, mens autoCommit er indstillet til falsk, understøttes ikke. Indstil gitterets autoCommit-indstilling til sand."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.da.CellMerging = {
		optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
		mergeStrategyNotAFunction: "Den specificerede mergeStrategy genkendes ikke som en gyldig foruddefineret værdi, eller en funktion med dette navn findes ikke."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.da.ColumnMoving = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			movingDialogButtonApplyText: 'Anvend',
			movingDialogButtonCancelText: 'Annuller',
			movingDialogCaptionButtonDesc: 'Flyt ned',
			movingDialogCaptionButtonAsc: 'Gå op',
			movingDialogCaptionText: 'Flyt kolonner',
			movingDialogDisplayText: 'Flyt kolonner',
			movingDialogDropTooltipText: "Flyt her",
			movingDialogCloseButtonTitle: 'Luk dialogen om flytning',
			dropDownMoveLeftText: 'Flyt til venstre',
			dropDownMoveRightText: 'Flyt til højre',
			dropDownMoveFirstText: 'Flyt først',
			dropDownMoveLastText: 'Flyt sidst',
			featureChooserNotReferenced: 'Der mangler en reference til Feature Chooser. Inkluder infragistics.ui.grid.featurechooser.js i dit projekt, eller brug en af de kombinerede scriptfiler.',
			movingToolTipMove: 'Flyt',
			featureChooserSubmenuText: 'Flyt til',
			columnVirtualizationEnabled: "Kolonneflytning kræver en anden virtualiseringsindstilling. Brug rowVirtualization og indstil virtualizationMode til 'continuous'."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.da.ColumnFixing = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			headerFixButtonText: 'Fiksér denne kolonne',
			headerUnfixButtonText: 'Frigør denne kolonne',
			featureChooserTextFixedColumn: 'Fiksér  kolonne',
			featureChooserTextUnfixedColumn: 'Frigør kolonne',
			groupByNotSupported: 'Kolonnefiksering kræver en anden konfiguration. Gruppér Efter-funktionen skal deaktiveres.',
			virtualizationNotSupported: 'Kolonnefiksering kræver en anden virtualiseringsindstilling. rowVirtualization skal bruges i stedet.',
			columnVirtualizationNotSupported: 'Kolonnefiksering kræver en anden virtualiseringsindstilling. columnVirtualization skal deaktiveres.',
			columnMovingNotSupported: 'Kolonnefiksering kræver en anden konfiguration. Kolonnebevægelse skal deaktiveres.',
			hidingNotSupported: 'Kolonnefiksering kræver en anden konfiguration. Skjul-funktionaliteten skal deaktiveres.',
			hierarchicalGridNotSupported: 'igHierarchicalGrid understøtter ikke kolonnefiksering. Kolonnefiksering skal deaktiveres.',
			responsiveNotSupported: 'Kolonnefiksering kræver en anden konfiguration. Den responsive funktionalitet skal deaktiveres.',
			noGridWidthNotSupported: 'Kolonnefiksering kræver en anden konfiguration. Gitterbredden skal indstilles enten som procenter eller som tal i pixels.',
			gridHeightInPercentageNotSupported: 'Kolonnefiksering kræver en anden konfiguration. Gitterhøjden skal indstilles i pixels.',
			defaultColumnWidthInPercentageNotSupported: "Kolonnefiksering kræver en anden konfiguration. Standardkolonnebredden skal indstilles som et tal i pixels.",
			columnsWidthShouldBeSetInPixels: 'Kolonnefiksering kræver en anden indstilling for kolonnebredde. Kolonnens bredde med nøgle {key} skal indstilles i pixels.',
			unboundColumnsNotSupported: 'Kolonnefiksering kræver en anden konfiguration. Ubundne kolonner skal deaktiveres.',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation kræver en anden konfiguration. editMode skal indstilles til 'cell' eller 'row'.",
			initialFixingNotApplied: 'Første rettelse kunne ikke anvendes til kolonne med nøgle: {0}. Årsag: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Forkert værdi for indstilling af gitterbredde. Når der er fikserede kolonner, skal bredden af det synlige område af ikke-fikserede kolonner være større end eller lig med værdien af minimalVisibleAreaWidth.',
			noneError: 'Din gitterkonfiguration er vellykket!',
			notValidIdentifierError: 'Den angivne kolonnenøgle er ikke gyldig. Angiv en kolonnetnøgle, der matcher nøglen til en af de definerede gitterkolonner.',
			fixingRefusedError: 'Fiksering af denne kolonne understøttes i øjeblikket ikke. Unfix en anden synlig kolonne, eller brug metoden showColumn() i enhver skjult ikke-fikseret kolonne først.',
			fixingRefusedMinVisibleAreaWidthError: 'Denne kolonne kan ikke fikseres. Dens bredde overstiger den ledige plads til fiksering af en kolonne i gitteret.',
			alreadyHiddenError: 'Det er i øjeblikket ikke muligt at fiksere/frigøre denne kolonne. Metoden showColumn() skal først bruges på kolonnen.',
			alreadyUnfixedError: 'Denne kolonne er allerede frigjort.',
			alreadyFixedError: 'Denne kolonne er allerede fikseret.',
			unfixingRefusedError: 'Frigørelse af denne kolonne er i øjeblikket ikke mulig. showColumn()-metoden skal bruges på enhver skjult, fikseret kolonne først.',
			targetNotFoundError: 'Målkolonnen med nøgle {key} kunne ikke findes. Bekræft nøglen, der bruges til søgningen, og juster den, hvis det er nødvendigt.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.da.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			loadMoreDataButtonText: 'Indlæs flere data',
			appendRowsOnDemandRequiresHeight: 'Tilføjelse af rækker på forlangende kræver en anden konfiguration. Gitterhøjden skal indstilles.',
			groupByNotSupported: 'Tilføjelse af rækker på forlangende kræver en anden konfiguration. Gruppér Efter skal deaktiveres.',
			pagingNotSupported: 'Tilføjelse af rækker på forlangende kræver en anden konfiguration. Paging skal deaktiveres.',
			cellMergingNotSupported: 'Tilføjelse af rækker på forlangende kræver en anden konfiguration. Cellesammenfletning skal deaktiveres.',
			virtualizationNotSupported: 'Tilføjelse af rækker på forlangende kræver en anden konfiguration. Virtualisering skal deaktiveres.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.da.igGridResponsive = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			fixedVirualizationNotSupported: 'Den responsive funktionalitet kræver en anden virtualiseringsindstilling. virtualizationMode skal indstilles til "continuous".'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.da.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} kan ikke redigeres efter initialisering. Dens værdi skal indstilles under initialiseringen.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Multikolonne-sidehoveder kræver en anden konfiguration. columnVirtualization skal deaktiveres.',
			cannotExpandMultiColumnHeader: "Multikolonne-sidehovedet overskrider den maksimalt tilladte faste arealbredde og kan derfor ikke udvides",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'Du skal have mindst en kolonne vist, når du udvider eller skjuler et multikolonne-sidehoved.',
			collapsedColumnIconTooltip: "Udvid",
			expandedColumnIconTooltip: "Kollaps"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.da.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.da.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.da.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.da.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.da.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.da.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.da.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.da.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.da.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.da.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.da.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.da.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.da.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.da.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.da.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.da.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.da.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.da.HierarchicalGrid;
	return $.ig.locale.da;
}));// REMOVE_FROM_COMBINED_FILES