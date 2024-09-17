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
	$.ig.locale.ro = $.ig.locale.ro || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.ro.Grid = {
			noSuchWidget: "{featureName} nu a fost recunoscut. Verificați dacă există o astfel de caracteristică și ortografia este corectă.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns este activat, dar nu există înregistrări în sursa de date. Încărcați o sursă de date cu înregistrări pentru a putea determina coloanele.",
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			optionChangeNotScrollingGrid: "{optionName} nu poate fi editat după inițializare, deoarece grila dvs. inițial nu se derulează și va fi necesară redarea completă. Această opțiune trebuie setată în timpul inițializării.",
			widthChangeFromPixelsToPercentagesNotSupported: "Nu se poate modifica dinamic lățimea opțiunii grilei de la pixeli la procente.",
			widthChangeFromPercentagesToPixelsNotSupported: "Nu se poate modifica dinamic lățimea opțiunii grilei de la procente la pixeli.",
			noPrimaryKeyDefined: "Nu există o cheie primară definită pentru grilă. Definiți o cheie principală pentru a utiliza caracteristici precum editare grilă.",
			indexOutOfRange: "Indicele de rând specificat este în afara intervalului. Ar trebui furnizat un index de rând între 0 și {max}.",
			noSuchColumnDefined: "Cheia de coloană specificată nu este validă. Ar trebui furnizată o cheie de coloană care se potrivește cu una dintre coloanele de grilă definite.",
			columnIndexOutOfRange: "Indexul coloanei specificat este în afara intervalului. Ar trebui furnizat un index de coloană între 0 și {max}.",
			recordNotFound: "O înregistrare cu id {id} nu a putut fi găsită în vizualizarea datelor. Verificați ID-ul utilizat pentru căutare și reglați-l, dacă este necesar.",
			columnNotFound: "O coloană cu cheia {key} nu a putut fi găsită. Verificați cheia utilizată pentru căutare și reglați-o dacă este necesar.",
			colPrefix: "Coloană ",
			columnVirtualizationRequiresWidth: "Virtualizare și coloană Virtualizarea necesită setarea lățimii grilei sau a coloanelor sale. Furnizați o valoare pentru lățimea grilei, defaultColumnWidth sau lățimea fiecărei coloane.",
			virtualizationRequiresHeight: "Virtualizarea necesită setarea înălțimii grilei. Ar trebui furnizată o valoare pentru înălțimea grilei.",
			colVirtualizationDenied: "columnVirtualization necesită o altă setare VirtualizationMode. VirtualizationMode trebuie setat la 'fixed'.",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns este dezactivat și nu sunt definite coloane pentru grilă. Fie activați autoGenerateColumns, fie specificați manual coloanele.",
			//templatingEnabledButNoTemplate: "Activarea jQueryTemplating funcționează numai atunci când este definit un șablon. Șablonul trebuie setat prin opțiunea rowTemplate.",
			expandTooltip: "Extindeți rândul",
			collapseTooltip: "Restrânge rândul",
			movingNotAllowedOrIncompatible: "Coloana specificată nu a putut fi mutată. Verificați dacă o astfel de coloană există și poziția sa finală nu ar rupe aspectul coloanei.",
			allColumnsHiddenOnInitialization: "Toate coloanele nu pot fi ascunse în timpul inițializării. Cel puțin o coloană trebuie configurată ca vizibilă.",
			virtualizationNotSupportedWithAutoSizeCols: "Virtualizarea necesită o configurație de lățime a coloanei diferită de cea "*". Lățimea coloanei trebuie setată ca număr în pixeli.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Virtualizarea coloanei necesită o configurație diferită a lățimii grilei. Lățimea coloanei trebuie setată ca număr în pixeli.",
			mixedWidthsNotSupported: "Toate coloanele trebuie să aibă lățimea setată în același mod. Setați toate lățimile coloanelor fie ca procente, fie ca număr în pixeli.",
			multiRowLayoutColumnError: "Coloana cu cheia: {key1} nu a putut fi adăugată la aspectul cu mai multe rânduri, deoarece locul său în aspect a fost deja luat de coloana cu cheia: {key2}.",
			multiRowLayoutNotComplete: "Aspectul pe mai multe rânduri nu este complet. Definiția coloanei creează un aspect care are spații goale și nu poate fi redat corect.",
			multiRowLayoutMixedWidths: "Lățimile mixte (procente și pixeli) nu sunt acceptate în aspectul cu mai multe rânduri. Vă rugăm să definiți toate lățimile coloanelor fie în pixeli, fie în procente. ",
			multiRowLayoutHidingNotSupported: "Aspectul pe mai multe rânduri nu acceptă coloanele ascunse. Eliminați coloanele ascunse din definițiile coloanelor.",
			scrollableGridAreaNotVisible: "Zonele fixate de antet și subsol sunt mai mari decât înălțimea disponibilă a grilei. Zona defilabilă nu este vizibilă. Vă rugăm să setați o înălțime mai mare a grilei.",
			featureNotSupportedWithMRL: "{featureName} nu este acceptat cu aspectul cu mai multe rânduri. Vă rugăm să eliminați caracteristica din lista de caracteristici.",
			editorTypeCannotBeDetermined: 'Actualizarea nu a avut suficiente informații pentru a determina corect tipul de editor pe care să îl utilizați pentru coloană: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.ro.HierarchicalGrid = {
		noPrimaryKey: "igHierarchicalGrid necesită definirea unei chei primare. Ar trebui furnizată o cheie primară.",
		expandTooltip: "Extindeți rândul",
		collapseTooltip: "Restrânge rândul"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.ro.GridFeatureChooser = {
		featureChooserTooltip: "Selector de funcții"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.ro.GridFiltering = {
		    optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			startsWithNullText: "Începe cu...",
			endsWithNullText: "Se termină cu...",
			containsNullText: "Conține ...",
			doesNotContainNullText: "Nu conține...",
			equalsNullText: "Egal ...",
			doesNotEqualNullText: "Nu este egal...",
			greaterThanNullText: "Mai mare ca...",
			lessThanNullText: "Mai puțin decât...",
			greaterThanOrEqualToNullText: "Mai mare sau egal cu ...",
			lessThanOrEqualToNullText: "Mai mic sau egal cu...",
			onNullText: "Pe...",
			notOnNullText: "Nu pe...",
			afterNullText: "După",
			beforeNullText: "Înainte de",
			emptyNullText: "Gol",
			notEmptyNullText: "Nu gol",
			nullNullText: "Nul",
			notNullNullText: "Nu nul",
			emptyLabel: "Gol",
			notEmptyLabel: "Nu gol",
			nullLabel: "Nul",
			notNullLabel: "Nu nul",
			startsWithLabel: "Începe cu",
			endsWithLabel: "Se termină cu",
			containsLabel: "Conține",
			doesNotContainLabel: "Nu conține",
			equalsLabel: "La fel",
			doesNotEqualLabel: "Nu este egal",
			greaterThanLabel: "Mai mare ca",
			lessThanLabel: "Mai puțin decât",
			greaterThanOrEqualToLabel: "Mai mare sau egal cu",
			lessThanOrEqualToLabel: "Mai mic sau egal cu",
			trueLabel: "True",
			falseLabel: "False",
			afterLabel: "După",
			beforeLabel: "Înainte de",
			todayLabel: "Azi",
			yesterdayLabel: "Ieri",
			thisMonthLabel: "Luna aceasta",
			lastMonthLabel: "Luna trecuta",
			nextMonthLabel: "Luna viitoare",
			thisYearLabel: "Anul acesta",
			lastYearLabel: "Anul trecut",
			nextYearLabel: "Anul următor",
			atLabel: "La",
			atNullText: "La...",
			notAtLabel: "Nu la",
			notAtNullText: "Nu la...",
			atBeforeLabel: "La sau înainte",
			atBeforeNullText: "La sau înainte ...",
			atAfterLabel: "La sau după",
			atAfterNullText: "La sau după ...",
			clearLabel: "Ștergeți filtrul",
			noFilterLabel: "Nu",
			onLabel: "Pe",
			notOnLabel: "Nu pe",
			advancedButtonLabel: "Avansat",
			filterDialogCaptionLabel: "Filtru avansat",
			filterDialogConditionLabel1: "Afișați potrivirile înregistrărilor ",
			filterDialogConditionLabel2: " dintre următoarele criterii",
			filterDialogConditionDropDownLabel: "Starea filtrării",
			filterDialogOkLabel: "Căutare",
			filterDialogCancelLabel: "Anulare",
			filterDialogAnyLabel: "ORICE",
			filterDialogAllLabel: "TOATE",
			filterDialogAddLabel: "Adăuga",
			filterDialogErrorLabel: "Ați atins numărul maxim de filtre acceptate.",
			filterDialogCloseLabel: "Închideți dialogul de filtrare",
			filterSummaryTitleLabel: "Rezultatele căutării",
			filterSummaryTemplate: "${matches} înregistrări potrivite",
			filterDialogClearAllLabel: "Curata tot",
			filterEditorLabel: "Editor de filtrare ${editorType} pentru coloana ${columnName}",
			tooltipTemplate: "S-a aplicat filtrul ${condition}",
			dropDownButtonLabel: "Comutați meniul derulant de filtrare",
			advancedFilterButtonLabel: "Deschideți dialogul de filtrare avansată",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Ascunde filtrul",
			featureChooserTextHide: "Afișați filtrul",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Filtru avansat",
			virtualizationSimpleFilteringNotAllowed: "Virtualizarea coloanei necesită un alt tip de filtrare. Setați modul de filtrare la 'advanced' sau dezactivați AdvancedModeEditorsVisible",
			multiRowLayoutSimpleFilteringNotAllowed: "Aspectul pe mai multe rânduri necesită un alt tip de filtrare. Setați modul de filtrare la 'advanced'",
			featureChooserNotReferenced: "O referință la Selectorul de funcții lipsește. Includeți infragistics.ui.grid.featurechooser.js în proiectul dvs., utilizați un încărcător sau unul dintre fișierele script combinate.",
			conditionListLengthCannotBeZero: "Matricea conditionList din columnSettings este goală. Ar trebui să se furnizeze o matrice adecvată pentru condiția listă.",
			conditionNotValidForColumnType: "Condiția '{0}' nu este validă pentru configurația curentă. Ar trebui înlocuit cu o condiție adecvată pentru tipul de coloană {1}.",
			defaultConditionContainsInvalidCondition: "defaultExpression pentru coloana '{0}' conține o condiție care nu este permisă. Ar trebui înlocuit cu o condiție potrivită pentru tipul de coloană {0}.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "Condiția inițială setată în columnSettings pentru coloana '{0}' nu este din standard (sau condiții personalizate) sau nu este disponibilă în matricea conditionList setată în columnSettings. Vă rugăm să aplicați o condiție validă."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.ro.GridGroupBy = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			emptyGroupByAreaContent: "Trageți o coloană aici sau {0} în Grupare după",
			emptyGroupByAreaContentSelectColumns: "selectați coloane",
			emptyGroupByAreaContentSelectColumnsCaption: "selectați coloane",
			expandTooltip: "Extindeți Rândul grupat",
			collapseTooltip: "Restrângeți rândul grupat",
			removeButtonTooltip: "Eliminați coloana grupată",
			modalDialogCaptionButtonDesc: "Sortare ascendentă",
			modalDialogCaptionButtonAsc: "Sortează descrescător",
			modalDialogCaptionButtonUngroup: "Anulează grupare",
			modalDialogGroupByButtonText: "A se grupa cu",
			modalDialogCaptionText: 'Adăugați la Grupare după',
			modalDialogDropDownLabel: 'Se afișează:',
			modalDialogClearAllButtonLabel: 'Curata tot',
			modalDialogRootLevelHierarchicalGrid: 'Rădăcină',
			modalDialogDropDownButtonCaption: "Arată/Ascunde",
			modalDialogButtonApplyText: 'Aplica',
			modalDialogButtonCancelText: 'Anulare',
			fixedVirualizationNotSupported: "Group By necesită o altă setare de virtualizare. VirtualizationMode trebuie setat la 'continuous'.",
			summaryRowTitle: 'Rând rezumat grupare',
			summaryIconTitle: "Rezumat pentru {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.ro.GridHiding = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			columnChooserDisplayText: "Alegeți coloana",
			hiddenColumnIndicatorTooltipText: "Coloane ascunse",
			columnHideText: "Ascunde",
			columnChooserCaptionLabel: "Alegeți coloana",
			//columnChooserCheckboxesHeader: "Vedere",
			//columnChooserColumnsHeader: "Coloană",
			columnChooserCloseButtonTooltip: "Închide",
			hideColumnIconTooltip: "Ascunde",
			featureChooserNotReferenced: "O referință la Selectorul de funcții lipsește. Includeți infragistics.ui.grid.featurechooser.js în proiectul dvs. sau utilizați unul dintre fișierele script combinate.",
			columnChooserShowText: "Spectacol",
			columnChooserHideText: "Ascunde",
			columnChooserResetButtonLabel: "Resetați",
			columnChooserButtonApplyText: 'Aplica',
			columnChooserButtonCancelText: 'Anulare'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.ro.GridResizing = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			noSuchVisibleColumn: "Nu există nicio coloană vizibilă pentru cheia specificată. Metoda showColumn() ar trebui utilizată pe coloană înainte de a încerca să o redimensionați.",
			resizingAndFixedVirtualizationNotSupported: "Redimensionarea coloanelor necesită o setare de virtualizare diferită. Utilizați rândulVirtualizare și setați modul de virtualizare la 'continuous'."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.ro.GridPaging = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			pageSizeDropDownLabel: "Spectacol ",
			pageSizeDropDownTrailingLabel: "înregistrări",
			//pageSizeDropDownTemplate: "Afișați înregistrări ${dropdown}",
			nextPageLabelText: "Următorul",
			prevPageLabelText: "Anterior",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "Pag",
			currentPageDropDownTrailingLabel: "din ${count}",
			//currentPageDropDownTemplate: "Pag ${dropdown} din ${count}",
			currentPageDropDownTooltip: "Alegeți indexul paginii",
			pageSizeDropDownTooltip: "Alegeți numărul de înregistrări pe pagină",
			pagerRecordsLabelTooltip: "Gama de înregistrări curente",
			prevPageTooltip: "Pagina precedentă",
			nextPageTooltip: "Pagina următoare",
			firstPageTooltip: "Prima pagina",
			lastPageTooltip: "Ultima pagina",
			pageTooltipFormat: "Pagina ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} din înregistrările ${recordCount}",
			invalidPageIndex: "Indexul paginii specificat nu este valid. Furnizați un index de pagină care este mai mare sau egal cu 0 și mai mic decât numărul total de pagini."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.ro.GridSelection = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			persistenceImpossible: "Selectarea persistentă necesită o configurație diferită. Opțiunea cheie primară a grilei trebuie configurată."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.ro.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			selectionNotLoaded: "igGridSelection nu a fost inițializat. Selecția ar trebui să fie activată pentru grilă.",
			columnVirtualizationEnabled: "Selectorii de rânduri necesită o setare de virtualizare diferită. Utilizați rândulVirtualizare sau setați modul de virtualizare la 'continuous'",
			selectedRecordsText: "Ați selectat ${checked} înregistrări.",
			deselectedRecordsText: "Ați deselectat înregistrările de ${unchecked}.",
			selectAllText: "Selectați toate înregistrările ${totalRecordsCount}",
			deselectAllText: "Deselectați toate înregistrările ${totalRecordsCount}",
			requireSelectionWithCheckboxes: "Selectarea este necesară atunci când sunt activate casetele de selectare"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.ro.GridSorting = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			sortedColumnTooltip: 'S-a sortat ${direction}',
			unsortedColumnTooltip: 'Sortează coloana',
			ascending: 'ascendent',
			descending: 'descendentă',
			modalDialogSortByButtonText: 'Sortează după',
			modalDialogResetButton: "Resetați",
			modalDialogCaptionButtonDesc: "Faceți clic pentru a sorta descendent",
			modalDialogCaptionButtonAsc: "Faceți clic pentru a sorta ascendent",
			modalDialogCaptionButtonUnsort: "Faceți clic pentru a elimina sortarea",
			featureChooserText: "Sortează pe Multiple",
			modalDialogCaptionText: "Sortează pe Multiple",
			modalDialogButtonApplyText: 'Aplica',
			modalDialogButtonCancelText: 'Anulare',
			sortingHiddenColumnNotSupport: 'Coloana specificată nu a putut fi sortată deoarece este ascunsă. Utilizați metoda showColumn() pe ea înainte de a încerca să o sortați.',
			featureChooserSortAsc: 'Sortare ascendentă',
			featureChooserSortDesc: 'Sortează descrescător'
			//modalDialogButtonSlideCaption: "Faceți clic pentru a afișa/ascunde coloanele sortate"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.ro.GridSummaries = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			featureChooserText: "Ascundeți rezumate",
			featureChooserTextHide: "Afișați rezumate",
			dialogButtonOKText: 'OK',
			dialogButtonCancelText: 'Anulare',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Afișați/ascundeți rezumate',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Numără',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Max',
			defaultSummaryRowDisplayLabelSum: 'Sumă',
			defaultSummaryRowDisplayLabelAvg: 'Media',
			defaultSummaryRowDisplayLabelCustom: 'Personalizat',
			calculateSummaryColumnKeyNotSpecified: "Cheia coloanei lipsește. Trebuie specificată o cheie de coloană pentru a calcula rezumate.",
			featureChooserNotReferenced: "O referință la Selectorul de funcții lipsește. Includeți infragistics.ui.grid.featurechooser.js în proiectul dvs. sau utilizați unul dintre fișierele script combinate."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.ro.GridUpdating = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			doneLabel: 'Terminat',
			doneTooltip: 'Opriți editarea și actualizarea',
			cancelLabel: 'Anulare',
			cancelTooltip: 'Opriți editarea fără actualizare',
			addRowLabel: 'Adăugați un rând nou',
			addRowTooltip: 'Începeți să adăugați un rând nou',
			deleteRowLabel: 'Ștergeți rândul',
			deleteRowTooltip: 'Ștergeți rândul',
			igTextEditorException: 'În prezent nu este posibilă actualizarea coloanelor șirului în grilă. ui.igTextEditor trebuie încărcat mai întâi.',
			igNumericEditorException: 'În prezent nu este posibilă actualizarea coloanelor numerice din grilă. ui.igNumericEditor trebuie încărcat mai întâi.',
			igCheckboxEditorException: 'În prezent nu este posibilă actualizarea coloanelor casetei de selectare din grilă. ui.igCheckboxEditor trebuie încărcat mai întâi.',
			igCurrencyEditorException: 'În prezent nu este posibilă actualizarea coloanelor numerice cu formatul monedei în grilă. ui.igCurrencyEditor trebuie încărcat mai întâi.',
			igPercentEditorException: 'În prezent, nu este posibilă actualizarea coloanelor numerice cu format procentual în grilă. ui.igPercentEditor trebuie încărcat mai întâi.',
			igDateEditorException: 'În prezent nu este posibilă actualizarea coloanelor de date din grilă. ui.igDateEditor trebuie încărcat mai întâi.',
			igDatePickerException: 'În prezent, nu este posibilă actualizarea coloanelor de date din grilă. ui.igDatePicker trebuie încărcat mai întâi.',
			igTimePickerException: 'În prezent, nu este posibilă actualizarea coloanelor de date din grilă. ui.igTimePicker trebuie încărcat mai întâi.',
			igComboException: 'În prezent, nu este posibil să utilizați un combo în grilă. ui.igCombo trebuie încărcat mai întâi.',
			igRatingException: 'În prezent, nu este posibil să utilizați igRating ca editor în grilă. ui.igRating ar trebui să fie încărcat mai întâi.',
			igValidatorException: 'În prezent nu este posibilă acceptarea validării cu opțiunile definite în igGridUpdating. ui.igValidator trebuie încărcat mai întâi.',
			noPrimaryKeyException: 'Pentru a sprijini operațiunile de actualizare după ce a fost șters un rând, aplicația ar trebui să definească primaryKey în opțiunile igGrid.',
			hiddenColumnValidationException: 'Nu se poate edita rândul care are o coloană ascunsă cu validarea activată.',
			dataDirtyException: 'Grid are tranzacții în așteptare care pot afecta redarea datelor. Pentru a preveni excepția, aplicația poate activa opțiunea autoCommit a igGrid sau ar trebui să proceseze dataDirty eveniment de igGridUpdating și să returneze false. În timpul procesării acelui eveniment, aplicația poate face și commit () date în igGrid.',
			recordOrPropertyNotFoundException: 'Înregistrarea sau proprietatea specificată nu a fost găsită. Verificați criteriile pentru căutarea dvs. și ajustați-le, dacă este necesar.',
			rowUpdatingNotSupportedWithColumnVirtualization: 'Actualizarea cu editMode: "row" necesită o configurație diferită. columnVirtualization ar trebui să fie dezactivată.',
			rowEditDialogCaptionLabel: 'Editați datele rândului',
			excelNavigationNotSupportedWithCurrentEditMode: "Navigarea Excel necesită o configurație diferită. editMode trebuie setat la 'cell' sau 'row'",
			columnNotFound: "Cheia de coloană specificată nu a fost găsită în colecția coloanelor vizibile sau indexul specificat a fost în afara intervalului.",
			rowOrColumnSpecifiedOutOfView: "Editarea rândului sau coloanei specificate nu este în prezent posibilă. Ar trebui să fie vizibilă în pagina curentă și în cadrul de virtualizare.",
			editingInProgress: "Un rând sau o celulă este în curs de editare. O altă procedură de actualizare nu poate începe înainte de finalizarea editării curente.",
			undefinedCellValue: 'Nedefinit nu poate fi setat ca valoare de celulă.',
			addChildTooltip: 'Adăugați un rând copil',
			multiRowGridNotSupportedWithCurrentEditMode: "Când grila are aspectul Multi-Row activat, este acceptat doar modul de editare a dialogului.",
			virtualizationNotSupportedWithoutAutoCommit: " Activarea actualizării și virtualizării în timp ce autoCommit este setat la fals nu este acceptată. Vă rugăm să setați opțiunea AutoCommit a grilei la adevărat."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.ro.CellMerging = {
		optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
		mergeStrategyNotAFunction: "FusionStrategy specificată nu este recunoscută ca o valoare predefinită validă sau o funcție cu acest nume nu este găsită."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.ro.ColumnMoving = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			movingDialogButtonApplyText: 'Aplica',
			movingDialogButtonCancelText: 'Anulare',
			movingDialogCaptionButtonDesc: 'Mutați în jos',
			movingDialogCaptionButtonAsc: 'Mutați în sus',
			movingDialogCaptionText: 'Mutați coloane',
			movingDialogDisplayText: 'Mutați coloane',
			movingDialogDropTooltipText: "Mutați-vă aici",
			movingDialogCloseButtonTitle: 'Închideți dialogul în mișcare',
			dropDownMoveLeftText: 'Mută la stânga',
			dropDownMoveRightText: 'Mută la dreapta',
			dropDownMoveFirstText: 'Mută primul',
			dropDownMoveLastText: 'Mută ultimul',
			featureChooserNotReferenced: 'O referință la Selectorul de funcții lipsește. Includeți infragistics.ui.grid.featurechooser.js în proiectul dvs. sau utilizați unul dintre fișierele script combinate.',
			movingToolTipMove: 'Mută',
			featureChooserSubmenuText: 'Mutați în',
			columnVirtualizationEnabled: "Mutarea coloanei necesită o setare de virtualizare diferită. Utilizați rândulVirtualizare sau setați modul de virtualizare la 'continuous'."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.ro.ColumnFixing = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			headerFixButtonText: 'Fixați această coloană',
			headerUnfixButtonText: 'Desfaceți această coloană',
			featureChooserTextFixedColumn: 'Fixați coloana',
			featureChooserTextUnfixedColumn: 'Desfaceți coloana',
			groupByNotSupported: 'Fixarea coloanei necesită o configurație diferită. Funcționalitatea Grupare după ar trebui să fie dezactivată.',
			virtualizationNotSupported: 'Fixarea coloanei necesită o setare de virtualizare diferită. rândVirtualizare ar trebui folosită în schimb.',
			columnVirtualizationNotSupported: 'Fixarea coloanei necesită o setare de virtualizare diferită. columnVirtualization ar trebui să fie dezactivată.',
			columnMovingNotSupported: 'Fixarea coloanei necesită o configurație diferită. Mutarea coloanei ar trebui să fie dezactivată.',
			hidingNotSupported: 'Fixarea coloanei necesită o configurație diferită. Funcționalitatea Ascundere ar trebui să fie dezactivată.',
			hierarchicalGridNotSupported: 'igHierarchicalGrid nu acceptă Fixarea coloanei. Fixarea coloanei ar trebui să fie dezactivată.',
			responsiveNotSupported: 'Fixarea coloanei necesită o configurație diferită. Funcționalitatea Responsive ar trebui să fie dezactivată.',
			noGridWidthNotSupported: 'Fixarea coloanei necesită o configurație diferită. Lățimea grilei trebuie setată fie ca procente, fie ca număr în pixeli.',
			gridHeightInPercentageNotSupported: 'Fixarea coloanei necesită o configurație diferită. Înălțimea grilei trebuie setată în pixeli.',
			defaultColumnWidthInPercentageNotSupported: "Fixarea coloanei necesită o configurație diferită. Lățimea implicită a coloanei trebuie setată ca număr în pixeli.",
			columnsWidthShouldBeSetInPixels: 'Fixarea coloanei necesită o setare diferită a lățimii coloanei. Lățimea coloanei cu cheia {key} trebuie setată în pixeli.',
			unboundColumnsNotSupported: 'Fixarea coloanei necesită o configurație diferită. Coloanele nelegate ar trebui să fie dezactivate.',
			excelNavigationNotSupportedWithCurrentEditMode: "Navigarea Excel necesită o configurație diferită. editMode trebuie setat la 'cell' sau 'row'.",
			initialFixingNotApplied: 'Fixarea inițială nu a putut fi aplicată pentru coloana cu cheia: {0}. Motiv: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Valoare incorectă pentru lățimea grilei opțiunii. Când există coloane fixe, lățimea zonei vizibile a coloanelor necorespunzătoare ar trebui să fie mai mare sau egală cu valoarea minimalVisibleAreaWidth.',
			noneError: 'Configurarea grilei dvs. este reușită!',
			notValidIdentifierError: 'Cheia de coloană specificată nu este validă. Furnizați o cheie de coloană care se potrivește cu una dintre coloanele de grilă definite.',
			fixingRefusedError: 'Fixarea acestei coloane nu este acceptată în prezent. Desfaceți o altă coloană vizibilă sau utilizați mai întâi metoda showColumn() pe orice coloană ascunsă neafișată.',
			fixingRefusedMinVisibleAreaWidthError: 'Această coloană nu poate fi fixată. Lățimea acestuia depășește spațiul disponibil pentru fixarea unei coloane în grilă.',
			alreadyHiddenError: 'Fixarea/Desfacerea acestei coloane nu este momentan posibilă. Mai întâi trebuie utilizată metoda showColumn() pe coloană.',
			alreadyUnfixedError: 'Această coloană este deja desfăcută.',
			alreadyFixedError: 'Această coloană este deja fixată.',
			unfixingRefusedError: 'Desfacerea acestei coloane nu este în prezent posibilă. Metoda showColumn() ar trebui folosită mai întâi pe orice coloană fixă ascunsă.',
			targetNotFoundError: 'Coloana țintă cu cheia {key} nu a putut fi găsită. Verificați cheia utilizată pentru căutare și reglați-o dacă este necesar.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.ro.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			loadMoreDataButtonText: 'Încărcați mai multe date',
			appendRowsOnDemandRequiresHeight: 'Adăugați rânduri la cerere necesită o configurație diferită. Înălțimea grilei trebuie setată.',
			groupByNotSupported: 'Adăugați rânduri la cerere necesită o configurație diferită. Grupare după ar trebui să fie dezactivat.',
			pagingNotSupported: 'Adăugați rânduri la cerere necesită o configurație diferită. Paginarea trebuie dezactivată.',
			cellMergingNotSupported: 'Adăugați rânduri la cerere necesită o configurație diferită. Fuziunea de celule ar trebui să fie dezactivată.',
			virtualizationNotSupported: 'Adăugați rânduri la cerere necesită o configurație diferită. Virtualizarea ar trebui să fie dezactivată.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.ro.igGridResponsive = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			fixedVirualizationNotSupported: 'Funcționalitatea Responsive necesită o setare de virtualizare diferită. virtualizationMode trebuie setat la "continuu".'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.ro.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} nu poate fi editat după inițializare. Valoarea acestuia trebuie setată în timpul inițializării.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Anteturile cu mai multe coloane necesită o configurație diferită. columnVirtualization ar trebui să fie dezactivată.',
			cannotExpandMultiColumnHeader: "Antetul cu mai multe coloane depășește lățimea maximă permisă a zonei fixe și, prin urmare, nu poate fi extins",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'Ar trebui să aveți cel puțin o coloană afișată atunci când extindeți sau restrângeți un antet cu mai multe coloane.',
			collapsedColumnIconTooltip: "Extinde",
			expandedColumnIconTooltip: "Restrânge"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.ro.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.ro.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.ro.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.ro.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.ro.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.ro.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.ro.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.ro.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.ro.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.ro.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.ro.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.ro.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.ro.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.ro.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.ro.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.ro.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.ro.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.ro.HierarchicalGrid;
	return $.ig.locale.ro;
}));// REMOVE_FROM_COMBINED_FILES