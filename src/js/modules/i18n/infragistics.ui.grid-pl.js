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
	$.ig.locale.pl = $.ig.locale.pl || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.pl.Grid = {
			noSuchWidget: "Nie rozpoznano funkcji {featureName}. Sprawdź, czy taka funkcja istnieje i czy pisownia jest prawidłowa.",
			autoGenerateColumnsNoRecords: "Funkcja autoGenerateColumns jest włączona, ale w źródle danych nie ma żadnych rekordów. Załaduj źródło danych z rekordami, aby móc określić kolumny.",
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			optionChangeNotScrollingGrid: "Opcji {optionName} nie można edytować po zainicjowaniu, ponieważ twoja siatka początkowo nie przewija się i będzie wymagane pełne ponowne renderowanie. Tę opcję należy ustawić podczas inicjowania.",
			widthChangeFromPixelsToPercentagesNotSupported: "Nie można dynamicznie zmieniać opcji szerokości siatki z pikseli na procenty.",
			widthChangeFromPercentagesToPixelsNotSupported: "Nie można dynamicznie zmieniać opcji szerokości siatki z wartości procentowych na piksele.",
			noPrimaryKeyDefined: "Nie ma zdefiniowanego klucza podstawowego dla siatki. Zdefiniuj klucz podstawowy, aby korzystać z takich funkcji, jak Edycja siatki.",
			indexOutOfRange: "Podany indeks wiersza jest poza zakresem. Należy podać indeks wiersza z przedziału od 0 do {max}.",
			noSuchColumnDefined: "Podany klucz kolumny jest nieprawidłowy. Należy podać klucz kolumny, który jest zgodny z kluczem jednej ze zdefiniowanych kolumn siatki.",
			columnIndexOutOfRange: "Podany indeks kolumny jest poza zakresem. Należy podać indeks kolumny z przedziału od 0 do {max}.",
			recordNotFound: "W widoku danych nie można znaleźć rekordu o identyfikatorze {id}. Sprawdź identyfikator używany do wyszukiwania i zmień go, jeśli to konieczne.",
			columnNotFound: "Nie można znaleźć kolumny z kluczem {key}. Sprawdź klucz używany do wyszukiwania i zmień go, jeśli to konieczne.",
			colPrefix: "Kolumna ",
			columnVirtualizationRequiresWidth: "Funkcje Virtualization i columnVirtualization wymagają ustawienia szerokości siatki lub jej kolumn. Podaj wartość szerokości siatki, wartość defaultColumnWidth lub szerokości poszczególnych kolumn.",
			virtualizationRequiresHeight: "Funkcja Virtualization wymaga ustawienia wysokości siatki. Należy podać wartość wysokości siatki.",
			colVirtualizationDenied: "Funkcja columnVirtualization wymaga innego ustawienia virtualizationMode. Element VirtualizationMode należy ustawić na 'fixed'.",
			noColumnsButAutoGenerateTrue: "Funkcja autoGenerateColumns jest wyłączona, a dla siatki nie zdefiniowano żadnych kolumn. Włącz funkcję autoGenerateColumns lub ręcznie określ kolumny.",
			//templatingEnabledButNoTemplate: "Włączenie funkcji jQueryTemplating ma zastosowanie tylko wtedy, gdy zdefiniowano szablon. Szablon należy ustawić za pomocą opcji rowTemplate.",
			expandTooltip: "Rozszerz wiersz",
			collapseTooltip: "Zwiń wiersz",
			movingNotAllowedOrIncompatible: "Nie można przenieść wskazanej kolumny. Sprawdź, czy taka kolumna istnieje, a jej położenie końcowe nie spowoduje uszkodzenia układu kolumny.",
			allColumnsHiddenOnInitialization: "Podczas inicjowania nie można ukryć wszystkich kolumn. Co najmniej jedna kolumna powinna być skonfigurowana jako widoczna.",
			virtualizationNotSupportedWithAutoSizeCols: "Funkcja Virtualization wymaga innej konfiguracji szerokości kolumn niż '*'. Szerokość kolumny należy ustawić jako liczbę w pikselach.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Wirtualizacja kolumn wymaga innej konfiguracji szerokości siatki. Szerokość kolumny należy ustawić jako liczbę w pikselach.",
			mixedWidthsNotSupported: "Wszystkie kolumny muszą mieć taką samą szerokość. Ustaw wszystkie szerokości kolumn jako wartości procentowe lub liczbę w pikselach.",
			multiRowLayoutColumnError: "Kolumny z kluczem: {key1} nie można dodać do układu wielowierszowego, ponieważ jej miejsce w układzie zostało już zajęte przez kolumnę z kluczem: {key2}.",
			multiRowLayoutNotComplete: "Układ wielowierszowy nie jest kompletny. Definicja kolumny tworzy układ, który ma puste przestrzenie i nie może być prawidłowo renderowany.",
			multiRowLayoutMixedWidths: "W układzie wielowierszowym różne zapisy szerokości (wartości procentowe i piksele) nie są obsługiwane. Zdefiniuj wszystkie szerokości kolumn w pikselach lub procentach. ",
			multiRowLayoutHidingNotSupported: "Układ wielowierszowy nie obsługuje ukrytych kolumn. Usuń ukryte kolumny z definicji kolumn.",
			scrollableGridAreaNotVisible: "Stałe obszary nagłówka i stopki są większe niż dostępna wysokość siatki. Przewijany obszar nie jest widoczny. Ustaw większą wysokość siatki.",
			featureNotSupportedWithMRL: "Funkcja {featureName} nie jest obsługiwana w układzie wielowierszowym. Usuń funkcję z listy funkcji.",
			editorTypeCannotBeDetermined: 'Aktualizacja nie zawierała wystarczających informacji, aby prawidłowo określić typ edytora używanego dla kolumny: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.pl.HierarchicalGrid = {
		noPrimaryKey: "Siatka igHierarchicalGrid wymaga zdefiniowania klucza podstawowego. Należy podać klucz podstawowy.",
		expandTooltip: "Rozszerz wiersz",
		collapseTooltip: "Zwiń wiersz"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.pl.GridFeatureChooser = {
		featureChooserTooltip: "Selektor funkcji"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.pl.GridFiltering = {
		    optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			startsWithNullText: "Rozpoczyna się od...",
			endsWithNullText: "Kończy się na...",
			containsNullText: "Zawiera...",
			doesNotContainNullText: "Nie zawiera...",
			equalsNullText: "Równa się...",
			doesNotEqualNullText: "Nie równa się...",
			greaterThanNullText: "Większe niż...",
			lessThanNullText: "Mniejsze niż...",
			greaterThanOrEqualToNullText: "Większe niż lub równe...",
			lessThanOrEqualToNullText: "Mniejsze niż lub równe...",
			onNullText: "W dniu...",
			notOnNullText: "Nie w dniu...",
			afterNullText: "Po",
			beforeNullText: "Przed",
			emptyNullText: "Puste",
			notEmptyNullText: "Niepuste",
			nullNullText: "Zero",
			notNullNullText: "Niezerowe",
			emptyLabel: "Puste",
			notEmptyLabel: "Niepuste",
			nullLabel: "Zero",
			notNullLabel: "Niezerowe",
			startsWithLabel: "Rozpoczyna się od",
			endsWithLabel: "Kończy się na",
			containsLabel: "Zawiera",
			doesNotContainLabel: "Nie zawiera",
			equalsLabel: "Równa się",
			doesNotEqualLabel: "Nie równa się",
			greaterThanLabel: "Większe niż",
			lessThanLabel: "Mniejsze niż",
			greaterThanOrEqualToLabel: "Większe niż lub równe",
			lessThanOrEqualToLabel: "Mniejsze niż lub równe",
			trueLabel: "True",
			falseLabel: "False",
			afterLabel: "Po",
			beforeLabel: "Przed",
			todayLabel: "Dzisiaj",
			yesterdayLabel: "Wczoraj",
			thisMonthLabel: "W tym miesiącu",
			lastMonthLabel: "W ubiegłym miesiącu",
			nextMonthLabel: "W przyszłym miesiącu",
			thisYearLabel: "W tym roku",
			lastYearLabel: "W ubiegłym roku",
			nextYearLabel: "W przyszłym roku",
			atLabel: "W",
			atNullText: "W...",
			notAtLabel: "Nie w",
			notAtNullText: "Nie w...",
			atBeforeLabel: "Nie później niż",
			atBeforeNullText: "Nie później niż...",
			atAfterLabel: "Nie wcześniej niż",
			atAfterNullText: "Nie wcześniej niż...",
			clearLabel: "Wyczyść filtr",
			noFilterLabel: "Nie",
			onLabel: "W",
			notOnLabel: "Nie w",
			advancedButtonLabel: "Zaawansowane",
			filterDialogCaptionLabel: "Filtr zaawansowany",
			filterDialogConditionLabel1: "Pokaż pasujące rekordy ",
			filterDialogConditionLabel2: " wg następujących kryteriów",
			filterDialogConditionDropDownLabel: "Warunek filtrowania",
			filterDialogOkLabel: "Szukaj",
			filterDialogCancelLabel: "Anuluj",
			filterDialogAnyLabel: "DOWOLNE",
			filterDialogAllLabel: "WSZYSTKO",
			filterDialogAddLabel: "Dodaj",
			filterDialogErrorLabel: "Osiągnięto maksymalną liczbę obsługiwanych filtrów.",
			filterDialogCloseLabel: "Zamknij okno filtrowania",
			filterSummaryTitleLabel: "Wyniki wyszukiwania",
			filterSummaryTemplate: "Pasujące rekordy: ${matches}",
			filterDialogClearAllLabel: "Wyczyść WSZYSTKO",
			filterEditorLabel: "Edytor filtrowania ${editorType} dla kolumny ${columnName}",
			tooltipTemplate: "Zastosowano filtr ${condition}",
			dropDownButtonLabel: "Przełącz listę rozwijaną filtrowania",
			advancedFilterButtonLabel: "Otwórz okno dialogowe zaawansowanego filtrowania",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Ukryj filtr",
			featureChooserTextHide: "Pokaż filtr",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Filtr zaawansowany",
			virtualizationSimpleFilteringNotAllowed: "Wirtualizacja kolumn wymaga innego typu filtrowania. Ustaw tryb filtrowania na 'zaawansowany' lub wyłącz opcję advancedModeEditorsVisible",
			multiRowLayoutSimpleFilteringNotAllowed: "Układ wielowierszowy wymaga innego typu filtrowania. Ustaw tryb filtrowania na 'zaawansowany'",
			featureChooserNotReferenced: "Brak odwołania do selektora funkcji. Uwzględnij plik infragistics.ui.grid.featurechooser.js w swoim projekcie, użyj modułu ładującego lub jednego z połączonych plików skryptów.",
			conditionListLengthCannotBeZero: "Tablica conditionList w ustawieniach columnSettings jest pusta. Należy podać odpowiednią tablicę dla listy conditionList.",
			conditionNotValidForColumnType: "Warunek '{0}' nie jest prawidłowy dla bieżącej konfiguracji. Należy go zastąpić warunkiem odpowiednim dla typu kolumny {1}.",
			defaultConditionContainsInvalidCondition: "Wyrażenie defaultExpression dla kolumny '{0}' zawiera warunek, który jest niedozwolony. Należy go zastąpić warunkiem odpowiednim dla typu kolumny {0}.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "Warunek początkowy ustawiony w parametrach columnSettings dla kolumny '{0}' nie pochodzi z warunków domyślnych (lub niestandardowych) lub nie jest dostępny w tablicy conditionList ustawionej w parametrach columnSettins. Zastosuj prawidłowy warunek."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.pl.GridGroupBy = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			emptyGroupByAreaContent: "Przeciągnij kolumnę tutaj lub {0} do Grupuj według",
			emptyGroupByAreaContentSelectColumns: "wybierz kolumny",
			emptyGroupByAreaContentSelectColumnsCaption: "wybierz kolumny",
			expandTooltip: "Rozwiń zgrupowany wiersz",
			collapseTooltip: "Zwiń zgrupowany wiersz",
			removeButtonTooltip: "Usuń zgrupowaną kolumnę",
			modalDialogCaptionButtonDesc: "Sortuj rosnąco",
			modalDialogCaptionButtonAsc: "Sortuj malejąco",
			modalDialogCaptionButtonUngroup: "Rozgrupuj",
			modalDialogGroupByButtonText: "Grupuj według",
			modalDialogCaptionText: 'Dodaj do grupy według',
			modalDialogDropDownLabel: 'Pokazane:',
			modalDialogClearAllButtonLabel: 'Wyczyść WSZYSTKO',
			modalDialogRootLevelHierarchicalGrid: 'Katalog główny',
			modalDialogDropDownButtonCaption: "Pokaż/Ukryj",
			modalDialogButtonApplyText: 'Zastosuj',
			modalDialogButtonCancelText: 'Anuluj',
			fixedVirualizationNotSupported: "Funkcja Grupuj według wymaga innego ustawienia wirtualizacji. Element virtualizationMode powinien być ustawiony na 'continuous'.",
			summaryRowTitle: 'Grupowanie wiersza podsumowania',
			summaryIconTitle: "Podsumowanie dla {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.pl.GridHiding = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			columnChooserDisplayText: "Wybór kolumn",
			hiddenColumnIndicatorTooltipText: "Ukryte kolumny",
			columnHideText: "Ukryj",
			columnChooserCaptionLabel: "Wybór kolumn",
			//columnChooserCheckboxesHeader: "Pokaż",
			//columnChooserColumnsHeader: "Kolumna",
			columnChooserCloseButtonTooltip: "Zamknij",
			hideColumnIconTooltip: "Ukryj",
			featureChooserNotReferenced: "Brak odwołania do selektora funkcji. Uwzględnij plik infragistics.ui.grid.featurechooser.js w swoim projekcie lub użyj jednego z połączonych plików skryptów.",
			columnChooserShowText: "Pokaż",
			columnChooserHideText: "Ukryj",
			columnChooserResetButtonLabel: "Resetuj",
			columnChooserButtonApplyText: 'Zastosuj',
			columnChooserButtonCancelText: 'Anuluj'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.pl.GridResizing = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			noSuchVisibleColumn: "Brak widocznej kolumny dla podanego klucza. Metody showColumn() należy użyć w kolumnie przed próbą zmiany rozmiaru kolumny.",
			resizingAndFixedVirtualizationNotSupported: "Zmiana rozmiaru kolumn wymaga innego ustawienia wirtualizacji. Użyj funkcji rowVirtualization i ustaw element virtualizationMode na 'continuous'."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.pl.GridPaging = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			pageSizeDropDownLabel: "Pokaż ",
			pageSizeDropDownTrailingLabel: "rekordy",
			//pageSizeDropDownTemplate: "Pokaż rekordy: ${dropdown}",
			nextPageLabelText: "Dalej",
			prevPageLabelText: "Wstecz",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "Str.",
			currentPageDropDownTrailingLabel: "z ${count}",
			//currentPageDropDownTemplate: "Str. ${dropdown} z ${count}",
			currentPageDropDownTooltip: "Wybierz indeks strony",
			pageSizeDropDownTooltip: "Wybierz liczbę rekordów na stronę",
			pagerRecordsLabelTooltip: "Bieżący zakres rekordów",
			prevPageTooltip: "Poprzednia strona",
			nextPageTooltip: "Następna strona",
			firstPageTooltip: "Pierwsza strona",
			lastPageTooltip: "Ostatnia strona",
			pageTooltipFormat: "Strona ${index}",
			pagerRecordsLabelTemplate: "${startRecord}–${endRecord} z ${recordCount} rekordów",
			invalidPageIndex: "Podany indeks strony jest nieprawidłowy. Podaj indeks strony większy lub równy 0 i mniejszy niż całkowita liczba stron."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.pl.GridSelection = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			persistenceImpossible: "Trwały wybór wymaga innej konfiguracji. Należy skonfigurować opcję klucza podstawowego siatki."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.pl.GridRowSelectors = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			selectionNotLoaded: "Nie zainicjowano igGridSelection. Zaznaczanie powinno być włączone dla siatki.",
			columnVirtualizationEnabled: "Selektory wierszy wymagają innego ustawienia wirtualizacji. Użyj funkcji rowVirtualization lub ustaw element virtualizationMode na 'continuous'.",
			selectedRecordsText: "Wybranych rekordów: ${checked}.",
			deselectedRecordsText: "Odznaczone rekordy: ${unchecked}.",
			selectAllText: "Wybierz wszystkie rekordy: ${totalRecordsCount}",
			deselectAllText: "Odznacz wszystkie rekordy: ${totalRecordsCount}",
			requireSelectionWithCheckboxes: "Wybór jest wymagany, gdy są zaznaczone pola wyboru"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.pl.GridSorting = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			sortedColumnTooltip: 'Posortowano: ${direction}',
			unsortedColumnTooltip: 'Sortuj kolumnę',
			ascending: 'rosnąco',
			descending: 'malejąco',
			modalDialogSortByButtonText: 'Sortuj według',
			modalDialogResetButton: "Resetuj",
			modalDialogCaptionButtonDesc: "Kliknij, aby posortować malejąco",
			modalDialogCaptionButtonAsc: "Kliknij, aby posortować rosnąco",
			modalDialogCaptionButtonUnsort: "Kliknij, aby usunąć sortowanie",
			featureChooserText: "Sortuj dla wielu",
			modalDialogCaptionText: "Sortuj dla wielu",
			modalDialogButtonApplyText: 'Zastosuj',
			modalDialogButtonCancelText: 'Anuluj',
			sortingHiddenColumnNotSupport: 'Nie można posortować wskazanej kolumny, ponieważ jest ukryta. Użyj względem niej metody showColumn() przed próbą sortowania.',
			featureChooserSortAsc: 'Sortuj rosnąco',
			featureChooserSortDesc: 'Sortuj malejąco'
			//modalDialogButtonSlideCaption: "Kliknij, aby wyświetlić/ukryć posortowane kolumny"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.pl.GridSummaries = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			featureChooserText: "Ukryj podsumowania",
			featureChooserTextHide: "Pokaż podsumowania",
			dialogButtonOKText: 'OK',
			dialogButtonCancelText: 'Anuluj',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Pokaż/ukryj podsumowania',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Liczba',
			defaultSummaryRowDisplayLabelMin: 'Min.',
			defaultSummaryRowDisplayLabelMax: 'Maks',
			defaultSummaryRowDisplayLabelSum: 'Suma',
			defaultSummaryRowDisplayLabelAvg: 'Śr.',
			defaultSummaryRowDisplayLabelCustom: 'Niestandardowo',
			calculateSummaryColumnKeyNotSpecified: "Brak klucza kolumny. Aby obliczyć sumy, należy określić klucz kolumny.",
			featureChooserNotReferenced: "Brak odwołania do selektora funkcji. Uwzględnij plik infragistics.ui.grid.featurechooser.js w swoim projekcie lub użyj jednego z połączonych plików skryptów."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.pl.GridUpdating = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			doneLabel: 'Gotowe',
			doneTooltip: 'Zatrzymaj edycję i zaktualizuj',
			cancelLabel: 'Anuluj',
			cancelTooltip: 'Zatrzymaj edycję bez aktualizowania',
			addRowLabel: 'Dodaj nowy wiersz',
			addRowTooltip: 'Zacznij dodawać nowy wiersz',
			deleteRowLabel: 'Usuń wiersz',
			deleteRowTooltip: 'Usuń wiersz',
			igTextEditorException: 'Obecnie nie jest możliwa aktualizacja kolumn z formatem tekstowym w siatce. Najpierw należy załadować edytor ui.igTextEditor.',
			igNumericEditorException: 'Obecnie nie jest możliwa aktualizacja kolumn z formatem liczbowym w siatce. Najpierw należy załadować edytor ui.igNumericEditor.',
			igCheckboxEditorException: 'Obecnie nie jest możliwa aktualizacja kolumn z polami wyboru w siatce. Najpierw należy załadować edytor Ui.igCheckboxEditor.',
			igCurrencyEditorException: 'Obecnie nie jest możliwa aktualizacja kolumn liczbowych z formatem walutowym w siatce. Najpierw należy załadować edytor ui.igCurrencyEditor.',
			igPercentEditorException: 'Obecnie nie jest możliwa aktualizacja kolumn liczbowych z formatem procentowym w siatce. Najpierw należy załadować edytor ui.igPercentEditor.',
			igDateEditorException: 'Obecnie nie jest możliwa aktualizacja kolumn z formatem daty w siatce. Najpierw należy załadować edytor ui.igDateEditor.',
			igDatePickerException: 'Obecnie nie jest możliwa aktualizacja kolumn z formatem daty w siatce. Najpierw należy załadować edytor Ui.igDatePicker.',
			igTimePickerException: 'Obecnie nie jest możliwa aktualizacja kolumn z formatem daty w siatce. Najpierw należy załadować edytor ui.igTimePicker.',
			igComboException: 'Obecnie nie jest możliwe użycie formatu złożonego w siatce. Najpierw należy załadować edytor ui.igCombo.',
			igRatingException: 'Obecnie nie jest możliwe użycie edytora igRating w siatce. Najpierw należy załadować edytor ui.igRating.',
			igValidatorException: 'Obecnie nie jest możliwa obsługa weryfikacji z opcjami zdefiniowanymi w igGridUpdating. Najpierw należy załadować element Ui.igValidator.',
			noPrimaryKeyException: 'W celu obsługi operacji aktualizacji po usunięciu wiersza aplikacja powinna zdefiniować klucz podstawowy primaryKey w opcjach siatki igGrid.',
			hiddenColumnValidationException: 'Nie można edytować wiersza, który zawiera ukrytą kolumnę z włączoną weryfikacją.',
			dataDirtyException: 'Siatka ma oczekujące transakcje, które mogą mieć wpływ na renderowanie danych. Aby zapobiec wystąpieniu wyjątku, aplikacja może włączyć opcję autoCommit w siatce igGrid lub powinna przetworzyć zdarzenie dataDirty z igGridUpdating i zwrócić wartość "false". Podczas przetwarzania tego zdarzenia aplikacja może również wykonywać operację commit() data w siatce igGrid.',
			recordOrPropertyNotFoundException: 'Nie znaleziono podanego rekordu lub podanej właściwości. Sprawdź kryteria wyszukiwania i zmień je, jeśli to konieczne.',
			rowUpdatingNotSupportedWithColumnVirtualization: 'Aktualizowanie za pomocą trybu editMode: "row" wymaga innej konfiguracji. Należy wyłączyć funkcję columnVirtualization.',
			rowEditDialogCaptionLabel: 'Edytuj dane wiersza',
			excelNavigationNotSupportedWithCurrentEditMode: "Nawigacja w programie Excel wymaga innej konfiguracji. Tryb edycji editMode powinien być ustawiony na 'cell' lub 'row'.",
			columnNotFound: "Podany klucz kolumny nie został znaleziony w kolekcji widocznych kolumn lub podany indeks był poza zakresem.",
			rowOrColumnSpecifiedOutOfView: "Edycja podanego wiersza lub podanej kolumny nie jest obecnie możliwa. Powinien być widoczny na bieżącej stronie i w ramce wirtualizacji.",
			editingInProgress: "Obecnie trwa edycja wiersza lub komórki. Inną procedurę aktualizacji można rozpocząć dopiero po zakończeniu bieżącej edycji.",
			undefinedCellValue: 'Nie można ustawić wartości niezdefiniowanej jako wartości komórki.',
			addChildTooltip: 'Dodaj wiersz podrzędny',
			multiRowGridNotSupportedWithCurrentEditMode: "Gdy siatka ma włączony układ wielowierszowy, obsługiwany jest wyłącznie tryb edycji okna dialogowego.",
			virtualizationNotSupportedWithoutAutoCommit: " Włączanie aktualizacji i wirtualizacji, gdy opcja autoCommit jest ustawiona na 'false', nie jest obsługiwane. Ustaw opcję autoCommit siatki na 'true'."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.pl.CellMerging = {
		optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
		mergeStrategyNotAFunction: "Podana strategia mergeStrategy nie jest rozpoznawana jako prawidłowa wstępnie zdefiniowana wartość lub nie znaleziono funkcji o tej nazwie."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.pl.ColumnMoving = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			movingDialogButtonApplyText: 'Zastosuj',
			movingDialogButtonCancelText: 'Anuluj',
			movingDialogCaptionButtonDesc: 'Przenieś w dół',
			movingDialogCaptionButtonAsc: 'Przenieś w górę',
			movingDialogCaptionText: 'Przenieś kolumny',
			movingDialogDisplayText: 'Przenieś kolumny',
			movingDialogDropTooltipText: "Przenieś tutaj",
			movingDialogCloseButtonTitle: 'Zamknij ruchome okno dialogowe',
			dropDownMoveLeftText: 'Przenieś w lewo',
			dropDownMoveRightText: 'Przenieś w prawo',
			dropDownMoveFirstText: 'Przesuń pierwsze',
			dropDownMoveLastText: 'Przesuń ostatnie',
			featureChooserNotReferenced: 'Brak odwołania do selektora funkcji. Uwzględnij plik infragistics.ui.grid.featurechooser.js w swoim projekcie lub użyj jednego z połączonych plików skryptów.',
			movingToolTipMove: 'Przenieś',
			featureChooserSubmenuText: 'Przenieś do',
			columnVirtualizationEnabled: "Przenoszenie kolumn wymaga innego ustawienia wirtualizacji. Użyj funkcji rowVirtualization lub ustaw element virtualizationMode na 'continuous'."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.pl.ColumnFixing = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			headerFixButtonText: 'Zablokuj tę kolumnę',
			headerUnfixButtonText: 'Odblokuj tę kolumnę',
			featureChooserTextFixedColumn: 'Zablokuj kolumnę',
			featureChooserTextUnfixedColumn: 'Odblokuj kolumnę',
			groupByNotSupported: 'Blokowanie kolumn wymaga innej konfiguracji. Funkcja Grupuj według powinna być wyłączona.',
			virtualizationNotSupported: 'Blokowanie kolumn wymaga innego ustawienia wirtualizacji. Zamiast tego należy użyć funkcji rowVirtualization.',
			columnVirtualizationNotSupported: 'Blokowanie kolumn wymaga innego ustawienia wirtualizacji. Należy wyłączyć funkcję columnVirtualization.',
			columnMovingNotSupported: 'Blokowanie kolumn wymaga innej konfiguracji. Przenoszenie kolumn powinno być wyłączone.',
			hidingNotSupported: 'Blokowanie kolumn wymaga innej konfiguracji. Funkcja ukrywania powinna być wyłączona.',
			hierarchicalGridNotSupported: 'Siatka igHierarchicalGrid nie obsługuje blokowania kolumn. Blokowanie kolumn powinno być wyłączone.',
			responsiveNotSupported: 'Blokowanie kolumn wymaga innej konfiguracji. Funkcja czasu odpowiedzi powinna być wyłączona.',
			noGridWidthNotSupported: 'Blokowanie kolumn wymaga innej konfiguracji. Szerokość siatki należy ustawić w procentach lub w pikselach.',
			gridHeightInPercentageNotSupported: 'Blokowanie kolumn wymaga innej konfiguracji. Wysokość siatki należy ustawić w pikselach.',
			defaultColumnWidthInPercentageNotSupported: "Blokowanie kolumn wymaga innej konfiguracji. Domyślną szerokość kolumny należy ustawić w pikselach.",
			columnsWidthShouldBeSetInPixels: 'Blokowanie kolumn wymaga innego ustawienia szerokości kolumny. Szerokość kolumny z kluczem {key} powinna być ustawiona w pikselach.',
			unboundColumnsNotSupported: 'Blokowanie kolumn wymaga innej konfiguracji. Niepowiązane kolumny powinny być wyłączone.',
			excelNavigationNotSupportedWithCurrentEditMode: "Nawigacja w programie Excel wymaga innej konfiguracji. Tryc edycji editMode powinien być ustawiony na 'cell' lub 'row'.",
			initialFixingNotApplied: 'Nie można było zastosować początkowej korekty dla kolumny z kluczem: {0}. Powód: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Nieprawidłowa wartość szerokości siatki opcji. W przypadku stałych kolumn szerokość widocznego obszaru niezablokowanych kolumn powinna być większa lub równa wartości minimalVisibleAreaWidth.',
			noneError: 'Twoja konfiguracja siatki jest prawidłowa!',
			notValidIdentifierError: 'Podany klucz kolumny jest nieprawidłowy. Podaj klucz kolumny, który jest zgodny z kluczem jednej ze zdefiniowanych kolumn siatki.',
			fixingRefusedError: 'Blokowanie tej kolumny nie jest obecnie obsługiwane. Najpierw odblokuj inną widoczną kolumnę lub użyj metody showColumn() względem dowolnej ukrytej, niezablokowanej kolumny.',
			fixingRefusedMinVisibleAreaWidthError: 'Nie można zablokować tej kolumny. Jej szerokość przekracza przestrzeń dostępną na zablokowanie kolumny w siatce.',
			alreadyHiddenError: 'Zablokowanie/odblokowanie tej kolumny nie jest obecnie możliwe. Najpierw należy użyć metody showColumn() względem kolumny.',
			alreadyUnfixedError: 'Ta kolumna jest już odblokowana.',
			alreadyFixedError: 'Ta kolumna jest już zablokowana.',
			unfixingRefusedError: 'Usunięcie tej kolumny nie jest obecnie możliwe. Najpierw należy użyć metody showColumn() względem dowolnej ukrytej zablokowanej kolumny.',
			targetNotFoundError: 'Nie można znaleźć kolumny docelowej z kluczem {key}. Sprawdź klucz używany do wyszukiwania i zmień go, jeśli to konieczne.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.pl.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			loadMoreDataButtonText: 'Załaduj więcej danych',
			appendRowsOnDemandRequiresHeight: 'Dołączanie wierszy na żądanie wymaga innej konfiguracji. Należy ustawić wysokość siatki.',
			groupByNotSupported: 'Dołączanie wierszy na żądanie wymaga innej konfiguracji. Funkcja Grupuj według powinna być wyłączona.',
			pagingNotSupported: 'Dołączanie wierszy na żądanie wymaga innej konfiguracji. Należy wyłączyć stronicowanie.',
			cellMergingNotSupported: 'Dołączanie wierszy na żądanie wymaga innej konfiguracji. Należy wyłączyć scalanie komórek.',
			virtualizationNotSupported: 'Dołączanie wierszy na żądanie wymaga innej konfiguracji. Należy wyłączyć wirtualizację.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.pl.igGridResponsive = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			fixedVirualizationNotSupported: 'Funkcja czasu odpowiedzi wymaga innego ustawienia wirtualizacji. Tryb virtualizationMode należy ustawić na "continuous".'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.pl.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "Opcji {optionName} nie można edytować po zainicjowaniu. Jej wartość należy ustawić podczas inicjowania.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Nagłówki wielokolumnowe wymagają innej konfiguracji. Należy wyłączyć funkcję columnVirtualization.',
			cannotExpandMultiColumnHeader: "Nagłówek wielokolumnowy przekracza maksymalną dozwoloną stałą szerokość obszaru i dlatego nie można go rozwinąć",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'Podczas rozwijania lub zwijania nagłówka wielokolumnowego powinna być widoczna co najmniej jedna kolumna.',
			collapsedColumnIconTooltip: "Rozwiń",
			expandedColumnIconTooltip: "Zwiń"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.pl.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.pl.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.pl.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.pl.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.pl.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.pl.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.pl.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.pl.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.pl.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.pl.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.pl.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.pl.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.pl.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.pl.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.pl.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.pl.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.pl.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.pl.HierarchicalGrid;
	return $.ig.locale.pl;
}));// REMOVE_FROM_COMBINED_FILES