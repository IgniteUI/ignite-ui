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
	$.ig.locale.sv = $.ig.locale.sv || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.sv.Grid = {
			noSuchWidget: "{featureName} kändes inte igen. Kontrollera att en sådan funktion finns och att stavningen är korrekt.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns är aktiverat, men det finns inga poster i datakällan. Ladda en datakälla med poster för att kunna bestämma kolumnerna.",
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			optionChangeNotScrollingGrid: "{optionName} kan inte redigeras efter initialisering eftersom ditt rutnät initialt inte rullar och fullständig återgivning krävs. Det här alternativet ska ställas in under initialiseringen.",
			widthChangeFromPixelsToPercentagesNotSupported: "Det går inte att ändra rutnätets alternativbredd dynamiskt från pixlar till procentandelar.",
			widthChangeFromPercentagesToPixelsNotSupported: "Det går inte att ändra rutnätets alternativbredd dynamiskt från procent till pixlar.",
			noPrimaryKeyDefined: "Det finns ingen primär nyckel definierad för rutnätet. Definiera en primär nyckel för att använda funktioner som Grid Editing.",
			indexOutOfRange: "Det angivna radindexet ligger utanför intervallet. Ett radindex mellan 0 och {max} ska anges.",
			noSuchColumnDefined: "Den angivna kolumnnyckeln är inte giltig. En kolumnyckel som matchar nyckeln till en av de definierade rutnätkolumnerna ska tillhandahållas.",
			columnIndexOutOfRange: "Det angivna kolumnindexet är utanför intervallet. Ett kolumnindex mellan 0 och {max} ska anges.",
			recordNotFound: "En post med id {id} kunde inte hittas i datavyn. Verifiera id som används för sökningen och justera det vid behov.",
			columnNotFound: "En kolumn med nyckel {key} kunde inte hittas. Verifiera nyckeln som används för sökningen och justera den vid behov.",
			colPrefix: "Kolumn ",
			columnVirtualizationRequiresWidth: "Virtualisering och kolumnVirtualisering kräver att rutnätets bredd eller dess kolumner ska ställas in. Ange ett värde för rutnätets bredd, defaultColumnWidth eller bredden för varje kolumn.",
			virtualizationRequiresHeight: "Virtualisering kräver att höjden på rutnätet ska ställas in. Ett värde för näthöjden bör anges.",
			colVirtualizationDenied: "columnVirtualization kräver en annan inställning för virtualizationMode. VirtualizationMode ska ställas in på 'fixed'.",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns är inaktiverat och inga kolumner har definierats för rutnätet. Antingen aktivera autoGenerateColumn eller ange kolumnerna manuellt.",
			//templatingEnabledButNoTemplate: "Aktivera jQueryTemplating fungerar bara när en mall är definierad. Mallen ska ställas in genom alternativet rowTemplate.",
			expandTooltip: "Expandera rad",
			collapseTooltip: "Dölj rad",
			movingNotAllowedOrIncompatible: "Den angivna kolumnen kunde inte flyttas. Kontrollera att en sådan kolumn finns och att dess slutposition inte skulle bryta kolumnlayouten.",
			allColumnsHiddenOnInitialization: "Alla kolumner kan inte döljas under initialiseringen. Minst en kolumn ska konfigureras som synlig.",
			virtualizationNotSupportedWithAutoSizeCols: "Virtualisering kräver en annan kolumnbreddskonfiguration än '*'. Kolumnbredden ska ställas in som ett antal i pixlar.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Kolumnvirtualisering kräver en annan konfiguration för rutnätbredd. Kolumnbredden ska ställas in som ett antal i pixlar.",
			mixedWidthsNotSupported: "Alla kolumner måste ha sin bredd inställd på samma sätt. Ställ in alla kolumnbredder antingen som procent eller som antal i pixlar.",
			multiRowLayoutColumnError: "Kolumnen med nyckel: {key1} kunde inte läggas till i Multi-Row Layout eftersom dess plats i layouten redan har tagits av kolumnen med key: {key2}.",
			multiRowLayoutNotComplete: "Multi-Row Layout är inte komplett. Kolumndefinitionen skapar en layout som har tomma utrymmen och som inte kan renderas korrekt.",
			multiRowLayoutMixedWidths: "Blandade bredder (procent och pixlar) stöds inte i Multi-Row Layout. Definiera alla kolumnbredder i antingen pixlar eller procent. ",
			multiRowLayoutHidingNotSupported: "Multi-Row Layout stöder inte dolda kolumner. Ta bort dolda kolumner från kolumndefinitionerna.",
			scrollableGridAreaNotVisible: "De fasta sidhuvuds- och sidfotsytorna är större än det tillgängliga rutnätets höjd. Det skrollbara området syns inte. Ställ in en större rutnäthöjd.",
			featureNotSupportedWithMRL: "{featureName} stöds inte med Layout för flera rader. Ta bort funktionen från funktionslistan.",
			editorTypeCannotBeDetermined: 'Uppdatering hade inte tillräckligt med information för att korrekt avgöra vilken typ av redigerare som ska användas för kolumn: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.sv.HierarchicalGrid = {
		noPrimaryKey: "igHierarchicalGrid kräver att en primär nyckel definieras. En primär nyckel bör tillhandahållas.",
		expandTooltip: "Expandera rad",
		collapseTooltip: "Dölj rad"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.sv.GridFeatureChooser = {
		featureChooserTooltip: "Funktionsväljare"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.sv.GridFiltering = {
		    optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			startsWithNullText: "Börjar med...",
			endsWithNullText: "Slutar med...",
			containsNullText: "Innehåller...",
			doesNotContainNullText: "Innehåller inte...",
			equalsNullText: "Är lika med...",
			doesNotEqualNullText: "Är inte lika med...",
			greaterThanNullText: "Större än...",
			lessThanNullText: "Mindre än...",
			greaterThanOrEqualToNullText: "Större än eller lika med...",
			lessThanOrEqualToNullText: "Mindre än eller lika med...",
			onNullText: "På...",
			notOnNullText: "Inte på...",
			afterNullText: "Efter",
			beforeNullText: "Innan",
			emptyNullText: "Tom",
			notEmptyNullText: "Inte tom",
			nullNullText: "Null",
			notNullNullText: "Inte null",
			emptyLabel: "Tom",
			notEmptyLabel: "Inte tom",
			nullLabel: "Null",
			notNullLabel: "Inte null",
			startsWithLabel: "Börjar med",
			endsWithLabel: "Slutar med",
			containsLabel: "Innehåller",
			doesNotContainLabel: "Innehåller inte",
			equalsLabel: "Är lika med",
			doesNotEqualLabel: "Är inte lika med",
			greaterThanLabel: "Större än",
			lessThanLabel: "Mindre än",
			greaterThanOrEqualToLabel: "Större än eller lika med",
			lessThanOrEqualToLabel: "Mindre än eller lika med",
			trueLabel: "True",
			falseLabel: "False",
			afterLabel: "Efter",
			beforeLabel: "Innan",
			todayLabel: "I dag",
			yesterdayLabel: "I går",
			thisMonthLabel: "Den här månaden",
			lastMonthLabel: "Förra månaden",
			nextMonthLabel: "Nästa månad",
			thisYearLabel: "Det här året",
			lastYearLabel: "Förra året",
			nextYearLabel: "Nästa år",
			atLabel: "Vid",
			atNullText: "På...",
			notAtLabel: "Inte vid",
			notAtNullText: "Inte vid...",
			atBeforeLabel: "Vid eller före",
			atBeforeNullText: "Vid eller före ...",
			atAfterLabel: "Vid eller efter",
			atAfterNullText: "Vid eller efter ...",
			clearLabel: "Rensa filtret",
			noFilterLabel: "Nej",
			onLabel: "﻿På",
			notOnLabel: "Inte på",
			advancedButtonLabel: "Avancerad",
			filterDialogCaptionLabel: "Avancerat filter",
			filterDialogConditionLabel1: "Visa matchande uppgifter ",
			filterDialogConditionLabel2: " av följande kriterier",
			filterDialogConditionDropDownLabel: "Filtreringsvillkor",
			filterDialogOkLabel: "Sök",
			filterDialogCancelLabel: "Avbryt",
			filterDialogAnyLabel: "SAMTLIGA",
			filterDialogAllLabel: "ALLT",
			filterDialogAddLabel: "Lägg till",
			filterDialogErrorLabel: "Du nådde det maximala antalet filter som stöds.",
			filterDialogCloseLabel: "Stäng filtreringsdialogrutan",
			filterSummaryTitleLabel: "Sökresultat",
			filterSummaryTemplate: "${matches} matchande uppgifter",
			filterDialogClearAllLabel: "Rensa alla",
			filterEditorLabel: "Filtreringsredigerare ${editorType} för kolumn ${columnName}",
			tooltipTemplate: "${condition} -filter tillämpat",
			dropDownButtonLabel: "Växla rullgardinsmenyn för filtrering",
			advancedFilterButtonLabel: "Öppna avancerad filtreringsdialog",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Dölj filter",
			featureChooserTextHide: "Visa filter",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Avancerat filter",
			virtualizationSimpleFilteringNotAllowed: "Kolumnvirtualisering kräver en annan typ av filtrering. Ställ in filtreringsläge på 'advanced' eller inaktivera advancedModeEditorsVisible",
			multiRowLayoutSimpleFilteringNotAllowed: "Multi-Row Layout kräver en annan typ av filtrering. Ställ in filtreringsläge på 'advanced'",
			featureChooserNotReferenced: "En referens till Feature Chooser saknas. Inkludera infragistics.ui.grid.featurechooser.js i ditt projekt, använd en laddare eller någon av de kombinerade skriptfilerna.",
			conditionListLengthCannotBeZero: "Arrayen conditionList i columnSettings är tom. En lämplig matris för conditionList bör tillhandahållas.",
			conditionNotValidForColumnType: "Villkoret '{0}' är inte giltigt för den aktuella konfigurationen. Det bör ersättas med ett villkor som är lämpligt för kolumntypen {1}.",
			defaultConditionContainsInvalidCondition: "defaultExpression för kolumnen '{0}' innehåller ett villkor som inte är tillåtet. Det bör ersättas med ett villkor som är lämpligt för kolumntypen {0}.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "Det ursprungliga villkoret i kolumninställningarna för kolumnen '{0}' kommer inte från standard (eller anpassade villkor) eller är inte tillgängligt i arrayen conditionList i columnSettings. Använd ett giltigt villkor."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.sv.GridGroupBy = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			emptyGroupByAreaContent: "Dra en kolumn hit eller {0} till Gruppera efter",
			emptyGroupByAreaContentSelectColumns: "välj kolumner",
			emptyGroupByAreaContentSelectColumnsCaption: "välj kolumner",
			expandTooltip: "Expandera grupperad rad",
			collapseTooltip: "Dölj grupperad rad",
			removeButtonTooltip: "Ta bort grupperad kolumn",
			modalDialogCaptionButtonDesc: "Sortera stigande",
			modalDialogCaptionButtonAsc: "Sortera fallande",
			modalDialogCaptionButtonUngroup: "Avgruppera",
			modalDialogGroupByButtonText: "Gruppera Efter",
			modalDialogCaptionText: 'Lägg till i Gruppera Efter',
			modalDialogDropDownLabel: 'Som visar:',
			modalDialogClearAllButtonLabel: 'Rensa ALLT',
			modalDialogRootLevelHierarchicalGrid: 'Rot',
			modalDialogDropDownButtonCaption: "Visa/Gömma",
			modalDialogButtonApplyText: 'Tillämpa',
			modalDialogButtonCancelText: 'Avbryt',
			fixedVirualizationNotSupported: "Group By kräver en annan virtualiseringsinställning. VirtualizationMode ska ställas in på 'continuous'.",
			summaryRowTitle: 'Grupperingssammanfattningsrad',
			summaryIconTitle: "Sammanfattning för {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.sv.GridHiding = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			columnChooserDisplayText: "Kolumnväljare",
			hiddenColumnIndicatorTooltipText: "Dolda kolumner",
			columnHideText: "Dölj",
			columnChooserCaptionLabel: "Kolumnväljare",
			//columnChooserCheckboxesHeader: "Se",
			//columnChooserColumnsHeader: "Kolumn",
			columnChooserCloseButtonTooltip: "Stäng",
			hideColumnIconTooltip: "Dölj",
			featureChooserNotReferenced: "En referens till Feature Chooser saknas. Inkludera infragistics.ui.grid.featurechooser.js i ditt projekt eller använd en av de kombinerade skriptfilerna.",
			columnChooserShowText: "Visa",
			columnChooserHideText: "Dölj",
			columnChooserResetButtonLabel: "Återställ",
			columnChooserButtonApplyText: 'Tillämpa',
			columnChooserButtonCancelText: 'Avbryt'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.sv.GridResizing = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			noSuchVisibleColumn: "Det finns ingen synlig kolumn för den angivna nyckeln. Metoden showColumn() ska användas på kolumnen innan du försöker ändra storlek på den.",
			resizingAndFixedVirtualizationNotSupported: "Att ändra storlek på kolumner kräver en annan virtualiseringsinställning. Använd rowVirtualization och ställ virtualizationMode till 'continuous'."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.sv.GridPaging = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			pageSizeDropDownLabel: "Visa ",
			pageSizeDropDownTrailingLabel: "uppgifter",
			//pageSizeDropDownTemplate: "Visa ${dropdown} uppgifter",
			nextPageLabelText: "Nästa",
			prevPageLabelText: "Föregående",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "Sid",
			currentPageDropDownTrailingLabel: "av ${count}",
			//currentPageDropDownTemplate: "Sid ${dropdown} av ${count}",
			currentPageDropDownTooltip: "Välj sidindex",
			pageSizeDropDownTooltip: "Välj antal poster per sida",
			pagerRecordsLabelTooltip: "Nuvarande registerintervall",
			prevPageTooltip: "Föregående sida",
			nextPageTooltip: "Nästa sida",
			firstPageTooltip: "Första sidan",
			lastPageTooltip: "Sista sidan",
			pageTooltipFormat: "Sida ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} av ${recordCount} uppgifter",
			invalidPageIndex: "Det angivna sidindexet är inte giltigt. Ange ett sidindex som är större än eller lika med 0 och mindre än det totala antalet sidor."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.sv.GridSelection = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			persistenceImpossible: "Bestående val kräver en annan konfiguration. Det primära nyckelalternativet för rutnätet ska konfigureras."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.sv.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			selectionNotLoaded: "igGridSelection har inte initierats. Val bör vara aktiverat för rutnätet.",
			columnVirtualizationEnabled: "Radväljare kräver en annan virtualiseringsinställning. Använd rowVirtualization eller ställ virtualizationMode till 'continuous'.",
			selectedRecordsText: "Du har valt ${kontrollerat} poster.",
			deselectedRecordsText: "Du har avmarkerat ${unchecked} poster.",
			selectAllText: "Välj alla ${totalRecordsCount} -poster",
			deselectAllText: "Avmarkera alla ${totalRecordsCount} -poster",
			requireSelectionWithCheckboxes: "Markering krävs när det finns kryssrutor aktiverade"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.sv.GridSorting = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			sortedColumnTooltip: 'Sorterat ${riktning}',
			unsortedColumnTooltip: 'Sortera kolumn',
			ascending: 'stigande',
			descending: 'fallande',
			modalDialogSortByButtonText: 'Sortera efter',
			modalDialogResetButton: "Återställ",
			modalDialogCaptionButtonDesc: "Klicka för att sortera fallande",
			modalDialogCaptionButtonAsc: "Klicka för att sortera stigande",
			modalDialogCaptionButtonUnsort: "Klicka för att ta bort sortering",
			featureChooserText: "Sortera på flera",
			modalDialogCaptionText: "Sortera på flera",
			modalDialogButtonApplyText: 'Tillämpa',
			modalDialogButtonCancelText: 'Avbryt',
			sortingHiddenColumnNotSupport: 'Den angivna kolumnen kunde inte sorteras eftersom den är dold. Använd showColumn() -metoden på den innan du försöker sortera den.',
			featureChooserSortAsc: 'Sortera stigande',
			featureChooserSortDesc: 'Sortera fallande'
			//modalDialogButtonSlideCaption: "Klicka för att visa/dölja sorterade kolumner"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.sv.GridSummaries = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			featureChooserText: "Dölj sammanfattningar",
			featureChooserTextHide: "Visa sammanfattningar",
			dialogButtonOKText: 'OK',
			dialogButtonCancelText: 'Avbryt',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Visa/dölj sammanfattningar',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Räkna',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Max',
			defaultSummaryRowDisplayLabelSum: 'Summa',
			defaultSummaryRowDisplayLabelAvg: 'Genomsnitt',
			defaultSummaryRowDisplayLabelCustom: 'Anpassad',
			calculateSummaryColumnKeyNotSpecified: "Kolumnnyckel saknas. En kolumnyckel bör anges för att beräkna sammanfattningar.",
			featureChooserNotReferenced: "En hänvisning till Feature Chooser saknas. Inkludera infragistics.ui.grid.featurechooser.js i ditt projekt eller använd en av de kombinerade skriptfilerna."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.sv.GridUpdating = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			doneLabel: 'Färdig',
			doneTooltip: 'Sluta redigera och uppdatera',
			cancelLabel: 'Avbryt',
			cancelTooltip: 'Sluta redigera utan att uppdatera',
			addRowLabel: 'Lägg till ny rad',
			addRowTooltip: 'Börja lägga till en ny rad',
			deleteRowLabel: 'Radera rad',
			deleteRowTooltip: 'Radera rad',
			igTextEditorException: 'Det är för närvarande inte möjligt att uppdatera strängkolumner i rutnätet. ui.igTextEditor bör laddas först.',
			igNumericEditorException: 'Det är för närvarande inte möjligt att uppdatera numeriska kolumner i rutnätet. ui.igNumericEditor bör laddas först.',
			igCheckboxEditorException: 'Det är för närvarande inte möjligt att uppdatera kryssrutkolumner i rutnätet. ui.igCheckboxEditor bör laddas först.',
			igCurrencyEditorException: 'Det är för närvarande inte möjligt att uppdatera numeriska kolumner med valutaformat i rutnätet. ui.igCurrencyEditor bör laddas först.',
			igPercentEditorException: 'Det är för närvarande inte möjligt att uppdatera numeriska kolumner med procentformat i rutnätet. ui.igPercentEditor bör laddas först.',
			igDateEditorException: 'Det är för närvarande inte möjligt att uppdatera datumkolumner i rutnätet. ui.igDateEditor bör laddas först.',
			igDatePickerException: 'Det är för närvarande inte möjligt att uppdatera datumkolumner i rutnätet. ui.igDatePicker bör laddas först.',
			igTimePickerException: 'Det är för närvarande inte möjligt att uppdatera datumkolumner i rutnätet. ui.igTimePicker bör laddas först.',
			igComboException: 'Det är för närvarande inte möjligt att använda en kombination i rutnätet. ui.igCombo bör laddas först.',
			igRatingException: 'Det är för närvarande inte möjligt att använda igRating som redigerare i rutnätet. ui.igRating bör laddas först.',
			igValidatorException: 'Det är för närvarande inte möjligt att stödja validering med de alternativ som definierats i igGridUpdating. ui.igValidator bör laddas först.',
			noPrimaryKeyException: 'För att stödja uppdateringsåtgärder efter att en rad har tagits bort, bör applikationen definiera primärnyckel i alternativ för igGrid.',
			hiddenColumnValidationException: 'Det går inte att redigera en rad som har en dold kolumn med aktiverad validering.',
			dataDirtyException: 'Rutnätet har väntande transaktioner som kan påverka renderingen av data. För att förhindra undantag kan applikationen aktivera autoCommit-alternativet för igGrid, eller så bör den behandla dataDirty-händelsen av igGridUpdating och returnera falskt. Under bearbetningen av den händelsen kan applikationen också utföra commit() data i igGrid.',
			recordOrPropertyNotFoundException: 'Den angivna posten eller egenskapen hittades inte. Kontrollera kriterierna för din sökning och justera dem vid behov.',
			rowUpdatingNotSupportedWithColumnVirtualization: 'Uppdatering med editMode: "row" kräver olika konfigurationer. columnVirtualization bör inaktiveras.',
			rowEditDialogCaptionLabel: 'Redigera raddata',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation kräver en annan konfiguration. editMode ska ställas in på 'cell' eller 'row'",
			columnNotFound: "Den angivna kolumnnyckeln hittades inte i de synliga kolumnernas samling eller så var det angivna indexet utanför intervallet.",
			rowOrColumnSpecifiedOutOfView: "Redigering av den angivna raden eller kolumnen är för närvarande inte möjligt. Det bör visas på den aktuella sidan och virtualiseringsramen.",
			editingInProgress: "En rad eller cell redigeras för närvarande. En annan uppdateringsprocedur kan inte starta innan den aktuella redigeringen är klar.",
			undefinedCellValue: 'Odefinierad kan inte ställas in som ett cellvärde.',
			addChildTooltip: 'Lägg till en underordnad rad',
			multiRowGridNotSupportedWithCurrentEditMode: "När nätet har Multi-Row Layout aktiverad stöds endast dialogredigeringsläge.",
			virtualizationNotSupportedWithoutAutoCommit: " Aktivering av uppdatering och virtualisering medan autoCommit är inställt på falskt stöds inte. Ställ in rutans autoCommit-alternativ till true."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.sv.CellMerging = {
		optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
		mergeStrategyNotAFunction: "Den angivna mergeStrategy känns inte igen som ett giltigt fördefinierat värde eller så har en funktion med detta namn inte hittats."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.sv.ColumnMoving = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			movingDialogButtonApplyText: 'Tillämpa',
			movingDialogButtonCancelText: 'Avbryt',
			movingDialogCaptionButtonDesc: 'Flytta ner',
			movingDialogCaptionButtonAsc: 'Flytta upp',
			movingDialogCaptionText: 'Flytta kolumner',
			movingDialogDisplayText: 'Flytta kolumner',
			movingDialogDropTooltipText: "Flytta hit",
			movingDialogCloseButtonTitle: 'Stäng rörlig dialog',
			dropDownMoveLeftText: 'Flytta vänster',
			dropDownMoveRightText: 'Flytta höger',
			dropDownMoveFirstText: 'Flytta först',
			dropDownMoveLastText: 'Flytta sist',
			featureChooserNotReferenced: 'En referens till Funktionsväljaren saknas. Inkludera infragistics.ui.grid.featurechooser.js i ditt projekt eller använd en av de kombinerade skriptfilerna.',
			movingToolTipMove: 'Flytta',
			featureChooserSubmenuText: 'Flytta till',
			columnVirtualizationEnabled: "Kolumnrörelse kräver en annan virtualiseringsinställning. Använd rowVirtualization eller ställ in virtualizationMode på 'continuous'."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.sv.ColumnFixing = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			headerFixButtonText: 'Fixera den här kolumnen',
			headerUnfixButtonText: 'Avfixera den här kolumnen',
			featureChooserTextFixedColumn: 'Fixera kolumn',
			featureChooserTextUnfixedColumn: 'Avfixera kolumnen',
			groupByNotSupported: 'Kolumnfixering kräver en annan konfiguration. Gruppera Efter-funktionaliteten borde vara avaktiverad.',
			virtualizationNotSupported: 'Kolumnfixering kräver en annan virtualiseringsinställning. rowVirtualization bör användas istället.',
			columnVirtualizationNotSupported: 'Kolumnfixering kräver en annan virtualiseringsinställning. columnVirtualization bör inaktiveras.',
			columnMovingNotSupported: 'Kolumnfixering kräver en annan konfiguration. Kolumnrörelse bör inaktiveras.',
			hidingNotSupported: 'Kolumnfixering kräver en annan konfiguration. Döljfunktionen bör inaktiveras.',
			hierarchicalGridNotSupported: 'igHierarchicalGrid stöder inte kolumnfixering. Kolumnfixering bör inaktiveras.',
			responsiveNotSupported: 'Kolumnfixering kräver en annan konfiguration. Responsivitetsfunktionaliteten bör inaktiveras.',
			noGridWidthNotSupported: 'Kolumnfixering kräver en annan konfiguration. Rutnätets bredd ska ställas in antingen som procent eller som antal i pixlar.',
			gridHeightInPercentageNotSupported: 'Kolumnfixering kräver en annan konfiguration. Rutnätets höjd bör ställas in i pixlar.',
			defaultColumnWidthInPercentageNotSupported: "Kolumnfixering kräver en annan konfiguration. Standardkolumnbredden ska ställas in som ett antal i pixlar.",
			columnsWidthShouldBeSetInPixels: 'Kolumnfixering kräver en annan kolumnbreddsinställning. Kolumnens bredd med nyckel {key} bör ställas in i pixlar.',
			unboundColumnsNotSupported: 'Kolumnfixering kräver en annan konfiguration. Obundna kolumner borde inaktiveras.',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation kräver en annan konfiguration. editMode ska ställas in på 'cell' eller 'rad'.",
			initialFixingNotApplied: 'Initial fixning kunde inte tillämpas för kolumn med nyckel: {0}. Orsak: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Felaktigt värde för tillvalet nätbredd. När det finns fasta kolumner bör bredden på det synliga området för ofixerade kolumner vara större än eller lika med värdet för minimalVisibleAreaWidth.',
			noneError: 'Din rutnätsinställning slutfördes korrekt!',
			notValidIdentifierError: 'Den angivna kolumnnyckeln är inte giltig. Ange en kolumnyckel som matchar nyckeln till en av de definierade rutnätkolumnerna.',
			fixingRefusedError: 'Fixering av denna kolumn stöds för närvarande inte. Avfixera en annan synlig kolumn eller använd metoden showColumn() i alla dolda icke-fixerade kolumner först.',
			fixingRefusedMinVisibleAreaWidthError: 'Den här kolumnen kan inte fixeras. Dess bredd överstiger det tillgängliga utrymmet för fixering av en kolumn i rutnätet.',
			alreadyHiddenError: 'Det är för närvarande inte möjligt att fixera/avfixera den här kolumnen. Metoden showColumn() bör användas i kolumnen först.',
			alreadyUnfixedError: 'Den här kolumnen är redan avfixerad.',
			alreadyFixedError: 'Den här kolumnen är redan fixerad.',
			unfixingRefusedError: 'Det går för närvarande inte att avfixera den här kolumnen. Metoden showColumn() bör användas i alla dolda fasta kolumner först.',
			targetNotFoundError: 'Målkolumn med nyckel {key} kunde inte hittas. Verifiera nyckeln som används för sökningen och justera den vid behov.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.sv.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			loadMoreDataButtonText: 'Ladda mer data',
			appendRowsOnDemandRequiresHeight: 'Bifoga rader på begäran kräver en annan konfiguration. Rutnätets höjd bör ställas in.',
			groupByNotSupported: 'Bifoga rader på begäran kräver en annan konfiguration. Gruppera Efter bör inaktiveras.',
			pagingNotSupported: 'Append Rows On Demand kräver en annan konfiguration. Personsökning bör inaktiveras.',
			cellMergingNotSupported: 'Append Rows On Demand kräver en annan konfiguration. Cellsammanfogning bör inaktiveras.',
			virtualizationNotSupported: 'Append Rows On Demand kräver en annan konfiguration. Virtualisering bör inaktiveras.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.sv.igGridResponsive = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			fixedVirualizationNotSupported: 'Responsiv funktionalitet kräver en annan virtualiseringsinställning. virtualizationMode ska ställas in på "continuous".'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.sv.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} kan inte redigeras efter initialisering. Dess värde bör ställas in under initialiseringen.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Rubriker med flera kolumner kräver en annan konfiguration. columnVirtualization bör inaktiveras.',
			cannotExpandMultiColumnHeader: "Rubrik med flera kolumner överstiger den maximalt tillåtna fasta areabredden och kan därför inte utökas",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'Du bör ha minst en kolumn när du expanderar eller kollapsar en rubrik med flera kolumner.',
			collapsedColumnIconTooltip: "Expandera",
			expandedColumnIconTooltip: "Kollapsa"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.sv.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.sv.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.sv.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.sv.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.sv.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.sv.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.sv.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.sv.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.sv.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.sv.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.sv.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.sv.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.sv.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.sv.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.sv.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.sv.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.sv.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.sv.HierarchicalGrid;
	return $.ig.locale.sv;
}));// REMOVE_FROM_COMBINED_FILES