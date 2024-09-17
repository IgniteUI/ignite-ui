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
	$.ig.locale.it = $.ig.locale.it || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.it.Grid = {
			noSuchWidget: "{featureName} non è stato riconosciuto. Verificare che tale funzionalità esista e che l'ortografia sia corretta.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns è abilitato, ma non ci sono record nell'origine dati. Caricare un'origine dati con record per poter determinare le colonne.",
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			optionChangeNotScrollingGrid: "{optionName} non può essere modificato dopo l'inizializzazione poiché inizialmente la griglia non scorre e sarà necessario un nuovo rendering completo. Questa opzione deve essere impostata durante l'inizializzazione.",
			widthChangeFromPixelsToPercentagesNotSupported: "Impossibile modificare in modo dinamico la larghezza dell'opzione della griglia da pixel a percentuali.",
			widthChangeFromPercentagesToPixelsNotSupported: "Impossibile modificare in modo dinamico la larghezza dell'opzione della griglia da percentuali a pixel.",
			noPrimaryKeyDefined: "Non è stata definita una chiave primaria per la griglia. Definire una chiave primaria per utilizzare funzionalità come Modifica griglia.",
			indexOutOfRange: "L'indice di riga specificato non è compreso nell'intervallo. È necessario fornire un indice di riga compreso tra 0 e {max}.",
			noSuchColumnDefined: "La chiave di colonna specificata non è valida. Dovrebbe essere fornita una chiave di colonna che corrisponde alla chiave di una delle colonne della griglia definite.",
			columnIndexOutOfRange: "L'indice di colonna specificato non è compreso nell'intervallo. È necessario fornire un indice di colonna compreso tra 0 e {max}.",
			recordNotFound: "Impossibile trovare un record con ID {id} nella visualizzazione dati. Verificare l'id utilizzato per la ricerca e, se necessario, modificarlo.",
			columnNotFound: "Impossibile trovare una colonna con chiave {key}. Verificare la chiave utilizzata per la ricerca e, se necessario, modificarla.",
			colPrefix: "Colonna ",
			columnVirtualizationRequiresWidth: "La virtualizzazione e columnVirtualization  richiedono l'impostazione della larghezza della griglia o delle sue colonne. Fornire un valore per la larghezza della griglia, defaultColumnWidth o la larghezza di ogni colonna.",
			virtualizationRequiresHeight: "La virtualizzazione richiede l'impostazione dell'altezza della griglia. È necessario fornire un valore per l'altezza della griglia.",
			colVirtualizationDenied: "columnVirtualization richiede un'impostazione virtualizationMode diversa. VirtualizationMode deve essere impostato su 'fixed'.",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns è disabilitato e non sono state definite colonne per la griglia. Abilitare autoGenerateColumns o specificare manualmente le colonne.",
			//templatingEnabledButNoTemplate: "L'abilitazione di jQueryTemplating funziona solo quando viene definito un modello. Il modello deve essere impostato tramite l'opzione rowTemplate.",
			expandTooltip: "Espandi riga",
			collapseTooltip: "Comprimi riga",
			movingNotAllowedOrIncompatible: "Impossibile spostare la colonna specificata. Verificare che tale colonna esista e che la sua posizione finale non interrompa il layout della colonna.",
			allColumnsHiddenOnInitialization: "Non è possibile nascondere tutte le colonne durante l'inizializzazione. Almeno una colonna deve essere configurata come visibile.",
			virtualizationNotSupportedWithAutoSizeCols: "La virtualizzazione richiede una configurazione della larghezza della colonna diversa da '*'. La larghezza della colonna deve essere impostata come un numero in pixel.",
			columnVirtualizationNotSupportedWithPercentageWidth: "La virtualizzazione delle colonne richiede una configurazione della larghezza della griglia diversa. La larghezza della colonna deve essere impostata come un numero in pixel.",
			mixedWidthsNotSupported: "Tutte le colonne devono avere la larghezza impostata allo stesso modo. Imposta tutte le larghezze di colonna come percentuali o come numero in pixel.",
			multiRowLayoutColumnError: "La colonna con chiave: {key1} non è stata aggiunta al layout multi-riga perché la colonna con chiave: {key2} ha già acquisito il suo posto nel layout.",
			multiRowLayoutNotComplete: "Il layout multi-riga non è completo. La definizione di colonna crea un layout con spazi vuoti e non può essere visualizzato correttamente.",
			multiRowLayoutMixedWidths: "Le larghezze miste (percentuale e pixel) non sono supportate nel layout multi-riga. Definire tutte le larghezze di colonna in pixel o percentuale. ",
			multiRowLayoutHidingNotSupported: "Il layout multi-riga non supporta le colonne nascoste. Rimuovere le colonne nascoste dalle definizioni delle colonne.",
			scrollableGridAreaNotVisible: "Le aree fisse di intestazione e piè di pagina sono più grandi dell'altezza della griglia disponibile. L'area scorrevole non è visibile. Impostare un'altezza della griglia maggiore.",
			featureNotSupportedWithMRL: "{featureName} non è supportato con Layout multi-riga. Rimuovere la funzionalità dall'elenco delle funzionalità.",
			editorTypeCannotBeDetermined: "L'aggiornamento non disponeva di informazioni sufficienti per determinare correttamente il tipo di editor da utilizzare per la colonna:  "
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.it.HierarchicalGrid = {
		noPrimaryKey: "igHierarchicalGrid richiede la definizione di una chiave primaria. È necessario fornire una chiave primaria.",
		expandTooltip: "Espandi riga",
		collapseTooltip: "Comprimi riga"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.it.GridFeatureChooser = {
		featureChooserTooltip: "Selettore funzioni"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.it.GridFiltering = {
		    optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			startsWithNullText: "Inizia con...",
			endsWithNullText: "Finisce con...",
			containsNullText: "Contiene...",
			doesNotContainNullText: "Non contiene...",
			equalsNullText: "Uguale...",
			doesNotEqualNullText: "Non è uguale...",
			greaterThanNullText: "Maggiore di...",
			lessThanNullText: "Minore di...",
			greaterThanOrEqualToNullText: "Maggiore o uguale a...",
			lessThanOrEqualToNullText: "Minore o uguale a...",
			onNullText: "Il…",
			notOnNullText: "Non attivo...",
			afterNullText: "Dopo",
			beforeNullText: "Prima",
			emptyNullText: "Vuoto",
			notEmptyNullText: "Non vuoto",
			nullNullText: "Null",
			notNullNullText: "Non null",
			emptyLabel: "Vuoto",
			notEmptyLabel: "Non vuoto",
			nullLabel: "Null",
			notNullLabel: "Non null",
			startsWithLabel: "Inizio per",
			endsWithLabel: "Fine per",
			containsLabel: "Contiene",
			doesNotContainLabel: "Non contiene",
			equalsLabel: "Uguale",
			doesNotEqualLabel: "Non è uguale",
			greaterThanLabel: "Maggiore di",
			lessThanLabel: "Minore di",
			greaterThanOrEqualToLabel: "Maggiore o uguale a",
			lessThanOrEqualToLabel: "Minore o uguale a",
			trueLabel: "True",
			falseLabel: "False",
			afterLabel: "Dopo",
			beforeLabel: "Prima",
			todayLabel: "Oggi",
			yesterdayLabel: "Ieri",
			thisMonthLabel: "Questo mese",
			lastMonthLabel: "Il mese scorso",
			nextMonthLabel: "Il prossimo mese",
			thisYearLabel: "Quest'anno",
			lastYearLabel: "L'anno scorso",
			nextYearLabel: "L'anno prossimo",
			atLabel: "A",
			atNullText: "A...",
			notAtLabel: "Non alle",
			notAtNullText: "Non alle...",
			atBeforeLabel: "A o prima",
			atBeforeNullText: "A o prima...",
			atAfterLabel: "A o dopo",
			atAfterNullText: "A o dopo...",
			clearLabel: "Cancella filtro",
			noFilterLabel: "Nessun",
			onLabel: "On",
			notOnLabel: "Non attivo",
			advancedButtonLabel: "Avanzate",
			filterDialogCaptionLabel: "Filtro avanzato",
			filterDialogConditionLabel1: "Mostra corrispondenza record ",
			filterDialogConditionLabel2: " dei seguenti criteri",
			filterDialogConditionDropDownLabel: "Condizione di filtro",
			filterDialogOkLabel: "Cerca",
			filterDialogCancelLabel: "Annulla",
			filterDialogAnyLabel: "QUALSIASI",
			filterDialogAllLabel: "TUTTI",
			filterDialogAddLabel: "Aggiungi",
			filterDialogErrorLabel: "Hai raggiunto il numero massimo di filtri supportati.",
			filterDialogCloseLabel: "Chiudi la finestra di dialogo del filtro",
			filterSummaryTitleLabel: "Risultati della ricerca",
			filterSummaryTemplate: "${matches} record corrispondenti",
			filterDialogClearAllLabel: "Cancella tutto",
			filterEditorLabel: "Editor di filtri ${editorType} per la colonna ${columnName}",
			tooltipTemplate: "Filtro ${condition} applicato",
			dropDownButtonLabel: "Attiva/disattiva il menu a discesa del filtro",
			advancedFilterButtonLabel: "Apri la finestra di dialogo del filtro avanzato",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Nascondi filtro",
			featureChooserTextHide: "Mostra filtro",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Filtro avanzato",
			virtualizationSimpleFilteringNotAllowed: "La virtualizzazione delle colonne richiede un diverso tipo di filtro. Imposta la modalità filtro su 'avanzato' o disabilita advancedModeEditorsVisible",
			multiRowLayoutSimpleFilteringNotAllowed: "Il layout multi-riga richiede un diverso tipo di filtro. Imposta la modalità di filtro su 'avanzato'",
			featureChooserNotReferenced: "Manca un riferimento a Scelta funzionalità. Includere infragistics.ui.grid.featurechooser.js nel progetto, utilizzare un caricatore o uno dei file di script combinati.",
			conditionListLengthCannotBeZero: "L'array conditionList in columnSettings è vuoto. È necessario fornire un array adatto per conditionList.",
			conditionNotValidForColumnType: "La condizione '{0}' non è valida per la configurazione corrente. Deve essere sostituito con una condizione adatta per il tipo di colonna {1}.",
			defaultConditionContainsInvalidCondition: "defaultExpression per la colonna '{0}' contiene una condizione non consentita. Dovrebbe essere sostituito con una condizione adatta per il tipo di colonna {0}.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "La condizione iniziale impostata in columnSettings per la colonna '{0}' non proviene dalle condizioni predefinite (o personalizzate) o non è disponibile nell'array conditionList impostato in columnSettins.Applicare una condizione valida."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.it.GridGroupBy = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			emptyGroupByAreaContent: "Trascinare una colonna qui o {0} in Raggruppa per",
			emptyGroupByAreaContentSelectColumns: "seleziona colonne",
			emptyGroupByAreaContentSelectColumnsCaption: "seleziona colonne",
			expandTooltip: "Espandi riga raggruppata",
			collapseTooltip: "Comprimi riga raggruppata",
			removeButtonTooltip: "Rimuovi colonna raggruppata",
			modalDialogCaptionButtonDesc: "Ordinamento crescente",
			modalDialogCaptionButtonAsc: "Ordinamento decrescente",
			modalDialogCaptionButtonUngroup: "Togli dal gruppo",
			modalDialogGroupByButtonText: "Raggruppa per",
			modalDialogCaptionText: 'Aggiungi a Raggruppa per',
			modalDialogDropDownLabel: 'Mostra:',
			modalDialogClearAllButtonLabel: 'Cancella tutto',
			modalDialogRootLevelHierarchicalGrid: 'Root',
			modalDialogDropDownButtonCaption: "Mostra / Nascondi",
			modalDialogButtonApplyText: 'Applica',
			modalDialogButtonCancelText: 'Annulla',
			fixedVirualizationNotSupported: "Raggruppa per richiede un'altra impostazione di virtualizzazione. VirtualizationMode deve essere impostato su 'continuous'.",
			summaryRowTitle: 'Raggruppamento della riga di riepilogo',
			summaryIconTitle: "Riepilogo per {0}: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.it.GridHiding = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			columnChooserDisplayText: "Scelta colonne",
			hiddenColumnIndicatorTooltipText: "Colonne nascoste",
			columnHideText: "Nascondi",
			columnChooserCaptionLabel: "Scelta colonne",
			//columnChooserCheckboxesHeader: "Visualizza",
			//columnChooserColumnsHeader: "Colonna",
			columnChooserCloseButtonTooltip: "Chiudi",
			hideColumnIconTooltip: "Nascondi",
			featureChooserNotReferenced: "Manca un riferimento a Scelta funzionalità. Includere infragistics.ui.grid.featurechooser.js nel progetto o utilizzare uno dei file di script combinati.",
			columnChooserShowText: "Mostra",
			columnChooserHideText: "Nascondi",
			columnChooserResetButtonLabel: "Reimposta",
			columnChooserButtonApplyText: 'Applica',
			columnChooserButtonCancelText: 'Annulla'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.it.GridResizing = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			noSuchVisibleColumn: "Nessuna colonna visibile per la chiave specificata. Il metodo showColumn() deve essere utilizzato nella colonna prima di provare a ridimensionarlo.",
			resizingAndFixedVirtualizationNotSupported: "Il ridimensionamento delle colonne richiede un'impostazione di virtualizzazione diversa. Utilizzare rowVirtualization e impostare virtualizationMode su 'continuous'."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.it.GridPaging = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			pageSizeDropDownLabel: "Mostra ",
			pageSizeDropDownTrailingLabel: "record",
			//pageSizeDropDownTemplate: "Mostra ${dropdown} record",
			nextPageLabelText: "Avanti",
			prevPageLabelText: "Prec",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "Pag",
			currentPageDropDownTrailingLabel: "di ${count}",
			//currentPageDropDownTemplate: "Pag ${dropdown} di ${count}",
			currentPageDropDownTooltip: "Scegli indice pagine",
			pageSizeDropDownTooltip: "Scegli il numero di record per pagina",
			pagerRecordsLabelTooltip: "Intervallo record correnti",
			prevPageTooltip: "Pagina precedente",
			nextPageTooltip: "Pagina successiva",
			firstPageTooltip: "Prima pagina",
			lastPageTooltip: "Ultima pagina",
			pageTooltipFormat: "Pagina ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} di ${recordCount} record",
			invalidPageIndex: "L'indice di pagina specificato non è valido. Fornire un indice di pagina maggiore o uguale a 0 e inferiore al numero totale di pagine."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.it.GridSelection = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			persistenceImpossible: "La selezione permanente richiede una configurazione diversa. L'opzione chiave primaria della griglia deve essere configurata."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.it.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			selectionNotLoaded: "igGridSelection non è stato inizializzato. La selezione deve essere abilitata per la griglia.",
			columnVirtualizationEnabled: "I selettori di riga richiedono un'impostazione di virtualizzazione diversa. Utilizzare rowVirtualization o impostare virtualizationMode su 'continuous'.",
			selectedRecordsText: "Hai selezionato ${controllato} record.",
			deselectedRecordsText: "Hai deselezionato ${unchecked} record.",
			selectAllText: "Seleziona tutti i ${totalRecordsCount} record",
			deselectAllText: "Deselezionare tutti i record ${totalRecordsCount}",
			requireSelectionWithCheckboxes: "La selezione è obbligatoria quando sono presenti caselle di controllo abilitate"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.it.GridSorting = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			sortedColumnTooltip: 'Ordinati ${direction}',
			unsortedColumnTooltip: 'Ordina colonna',
			ascending: 'crescente',
			descending: 'decrescente',
			modalDialogSortByButtonText: 'Ordina per',
			modalDialogResetButton: "Reimposta",
			modalDialogCaptionButtonDesc: "Fare clic per ordinare in ordine decrescente",
			modalDialogCaptionButtonAsc: "Fare clic per ordinare in ordine crescente",
			modalDialogCaptionButtonUnsort: "Fare clic per rimuovere l'ordinamento",
			featureChooserText: "Ordina per multipli",
			modalDialogCaptionText: "Ordina per multipli",
			modalDialogButtonApplyText: 'Applica',
			modalDialogButtonCancelText: 'Annulla',
			sortingHiddenColumnNotSupport: 'Impossibile ordinare la colonna specificata perché nascosta. Utilizzare il metodo showColumn() prima di provare a ordinarlo.',
			featureChooserSortAsc: 'Ordinamento crescente',
			featureChooserSortDesc: 'Ordinamento decrescente'
			//modalDialogButtonSlideCaption: "Fare clic per mostrare / nascondere le colonne ordinate"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.it.GridSummaries = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			featureChooserText: "Nascondi riepiloghi",
			featureChooserTextHide: "Mostra riepiloghi",
			dialogButtonOKText: 'OK',
			dialogButtonCancelText: 'Annulla',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Mostra / nascondi riepiloghi',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Conteggio',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Max',
			defaultSummaryRowDisplayLabelSum: 'Somma',
			defaultSummaryRowDisplayLabelAvg: 'Media',
			defaultSummaryRowDisplayLabelCustom: 'Personalizzato',
			calculateSummaryColumnKeyNotSpecified: "Manca la chiave della colonna. È necessario specificare una chiave di colonna per calcolare i riepiloghi.",
			featureChooserNotReferenced: "Manca un riferimento a Scelta funzionalità. Includere infragistics.ui.grid.featurechooser.js nel progetto o utilizzare uno dei file di script combinati."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.it.GridUpdating = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			doneLabel: 'Fine',
			doneTooltip: 'Interrompi la modifica e aggiorna',
			cancelLabel: 'Annulla',
			cancelTooltip: 'Interrompi la modifica senza aggiornare',
			addRowLabel: 'Aggiungi nuova riga',
			addRowTooltip: 'Inizia ad aggiungere una nuova riga',
			deleteRowLabel: 'Elimina riga',
			deleteRowTooltip: 'Elimina riga',
			igTextEditorException: 'Al momento non è possibile aggiornare le colonne stringa nella griglia. Occorre prima caricare ui.igTextEditor.',
			igNumericEditorException: 'Al momento non è possibile aggiornare colonne numeriche nella griglia. Occorre prima caricare ui.igNumericEditor.',
			igCheckboxEditorException: 'Al momento non è possibile aggiornare le colonne della casella di controllo nella griglia. Occorre prima caricare ui.igCheckboxEditor.',
			igCurrencyEditorException: 'Al momento non è possibile aggiornare colonne numeriche con il formato valuta nella griglia. Occorre prima caricare ui.igCurrencyEditor.',
			igPercentEditorException: 'Al momento non è possibile aggiornare colonne numeriche con il formato percentuale nella griglia. Occorre prima caricare ui.igPercentEditor.',
			igDateEditorException: 'Al momento non è possibile aggiornare le colonne della data nella griglia. Occorre prima caricare ui.igDateEditor.',
			igDatePickerException: 'Al momento non è possibile aggiornare le colonne della data nella griglia. Occorre prima caricare ui.igDatePicker.',
			igTimePickerException: 'Al momento non è possibile aggiornare le colonne della data nella griglia. Occorre prima caricare ui.igTimePicker.',
			igComboException: 'Al momento non è possibile utilizzare una combinazione nella griglia. Occorre prima caricare ui.igCombo.',
			igRatingException: 'Al momento non è possibile utilizzare igRating come editor nella griglia. Occorre prima caricare ui.igRating.',
			igValidatorException: 'Al momento non è possibile supportare la convalida con le opzioni definite in igGridUpdating. Occorre prima caricare ui.igValidator.',
			noPrimaryKeyException: "Per supportare le operazioni di aggiornamento dopo l'eliminazione di una riga, l'applicazione deve definire primaryKey nelle opzioni di igGrid.",
			hiddenColumnValidationException: 'Impossibile modificare la riga con una colonna nascosta con convalida abilitata.',
			dataDirtyException: "La griglia presenta transazioni in sospeso che potrebbero influire sul rendering dei dati. Per evitare eccezioni, l'applicazione potrebbe abilitare l'opzione autoCommit di igGrid oppure elaborare l'evento dataDirty di igGridUpdating e restituire false. Durante l'elaborazione dell'evento, l'applicazione può anche eseguire i dati commit() in igGrid.",
			recordOrPropertyNotFoundException: 'Impossibile trovare il record o la proprietà specificati. Verificare i criteri per la ricerca e, se necessario, modificarli.',
			rowUpdatingNotSupportedWithColumnVirtualization: 'Aggiornamento con editMode: "row" richiede una configurazione diversa. columnVirtualization deve essere disabilitato.',
			rowEditDialogCaptionLabel: 'Modifica dati riga',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation richiede una configurazione diversa. editMode dovrebbe essere impostato su 'cell' o 'row'.",
			columnNotFound: "La chiave della colonna specificata non è stata trovata nella raccolta delle colonne visibili o l'indice specificato non rientra nell'intervallo.",
			rowOrColumnSpecifiedOutOfView: "La modifica della riga o colonna specificata non è attualmente possibile. Dovrebbe essere visualizzato nella pagina corrente e nel frame di virtualizzazione.",
			editingInProgress: "Una riga o cella è attualmente in fase di modifica. Non è possibile avviare un'altra procedura di aggiornamento prima del completamento della modifica corrente.",
			undefinedCellValue: 'Non definito non può essere impostato come valore di cella.',
			addChildTooltip: 'Aggiungi una riga figlio',
			multiRowGridNotSupportedWithCurrentEditMode: "Quando la griglia ha il layout multi-riga abilitato, è supportata solo la modalità di modifica della finestra di dialogo.",
			virtualizationNotSupportedWithoutAutoCommit: " L'abilitazione dell'aggiornamento e della virtualizzazione mentre autoCommit è impostata su false non è supportata. Impostare l'opzione autoCommit della griglia su true."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.it.CellMerging = {
		optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
		mergeStrategyNotAFunction: "La mergeStrategy specificata non è riconosciuta come valore predefinito valido o non è stata trovata una funzione con questo nome. "
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.it.ColumnMoving = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			movingDialogButtonApplyText: 'Applica',
			movingDialogButtonCancelText: 'Annulla',
			movingDialogCaptionButtonDesc: 'Sposta in basso',
			movingDialogCaptionButtonAsc: 'Sposta in alto',
			movingDialogCaptionText: 'Sposta colonne',
			movingDialogDisplayText: 'Sposta colonne',
			movingDialogDropTooltipText: "Sposta qui",
			movingDialogCloseButtonTitle: 'Chiudi finestra di dialogo mobile',
			dropDownMoveLeftText: 'Sposta a sinistra',
			dropDownMoveRightText: 'Sposta a destra',
			dropDownMoveFirstText: 'Sposta prima',
			dropDownMoveLastText: 'Sposta per ultimo',
			featureChooserNotReferenced: 'Manca un riferimento a Scelta funzionalità. Includere infragistics.ui.grid.featurechooser.js nel progetto o utilizzare uno dei file di script combinati.',
			movingToolTipMove: 'Sposta',
			featureChooserSubmenuText: 'Sposta a',
			columnVirtualizationEnabled: "Lo spostamento delle colonne richiede un'impostazione di virtualizzazione diversa. Utilizzare rowVirtualization o impostare virtualizationMode su 'continuous'."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.it.ColumnFixing = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			headerFixButtonText: 'Correggi questa colonna',
			headerUnfixButtonText: 'Annulla il fissaggio  di questa colonna',
			featureChooserTextFixedColumn: 'Correggi colonna',
			featureChooserTextUnfixedColumn: 'Annulla il fissaggio della colonna',
			groupByNotSupported: "La correzione delle colonne richiede una configurazione diversa. La funzionalità Raggruppa per deve essere disabilitata.",
			virtualizationNotSupported: "La correzione della colonna richiede un'impostazione di virtualizzazione diversa. Occorre utilizzare rowVirtualization.",
			columnVirtualizationNotSupported: "La correzione della colonna richiede un'impostazione di virtualizzazione diversa. columnVirtualization deve essere disabilitato.",
			columnMovingNotSupported: "La correzione delle colonne richiede una configurazione diversa. Lo spostamento delle colonne deve essere disabilitato.",
			hidingNotSupported: 'La correzione delle colonne richiede una configurazione diversa. La funzionalità di nascosto deve essere disabilitata.',
			hierarchicalGridNotSupported: 'igHierarchicalGrid non supporta la correzione delle colonne. Il fissaggio delle colonne deve essere disabilitato.',
			responsiveNotSupported: 'La correzione delle colonne richiede una configurazione diversa. La funzionalità Responsive deve essere disabilitata.',
			noGridWidthNotSupported: 'La correzione delle colonne richiede una configurazione diversa. La larghezza della griglia deve essere impostata come percentuale o come numero in pixel.',
			gridHeightInPercentageNotSupported: "La correzione delle colonne richiede una configurazione diversa. L'altezza della griglia deve essere impostata in pixel.",
			defaultColumnWidthInPercentageNotSupported: "La correzione delle colonne richiede una configurazione diversa. La larghezza della colonna predefinita deve essere impostata come un numero in pixel.",
			columnsWidthShouldBeSetInPixels: "La correzione della colonna richiede un'impostazione della larghezza della colonna diversa. La larghezza della colonna con chiave {key} deve essere impostata in pixel.",
			unboundColumnsNotSupported: 'La correzione delle colonne richiede una configurazione diversa. Le colonne non associate devono essere disabilitate.',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Navigation richiede una configurazione diversa. editMode dovrebbe essere impostato su 'cell' o 'row'.",
			initialFixingNotApplied: 'Impossibile applicare la correzione iniziale per la colonna con chiave: {0}. Motivo: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: "Valore errato per la larghezza della griglia delle opzioni. Quando sono presenti colonne fisse, la larghezza dell'area visibile delle colonne non fissate deve essere maggiore o uguale al valore di minimalVisibleAreaWidth.",
			noneError: 'La configurazione della griglia ha esito positivo!',
			notValidIdentifierError: 'La chiave di colonna specificata non è valida. Fornire una chiave di colonna corrispondente alla chiave di una delle colonne della griglia definite.',
			fixingRefusedError: "La correzione di questa colonna non è attualmente supportata. Annulla il fissaggio di un'altra colonna visibile o utilizza prima il metodo showColumn() su qualsiasi colonna nascosta non fissata.",
			fixingRefusedMinVisibleAreaWidthError: 'Questa colonna non può essere corretta. La sua larghezza supera lo spazio disponibile per la correzione di una colonna nella griglia.',
			alreadyHiddenError: 'Al momento non è possibile correggere / annullare la correzione di questa colonna. Il metodo showColumn() deve essere utilizzato prima nella colonna.',
			alreadyUnfixedError: 'Questa colonna è già non corretta.',
			alreadyFixedError: 'Questa colonna è già stata corretta.',
			unfixingRefusedError: "L'annullamento del fissaggio di questa colonna non è attualmente possibile. Il metodo showColumn() deve essere utilizzato prima su qualsiasi colonna fissa nascosta.",
			targetNotFoundError: 'Impossibile trovare la colonna di destinazione con la chiave {key}. Verificare la chiave utilizzata per la ricerca e, se necessario, modificarla.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.it.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			loadMoreDataButtonText: 'Carica più dati',
			appendRowsOnDemandRequiresHeight: "Aggiungi righe su richiesta richiede una configurazione diversa. L'altezza della griglia deve essere impostata.",
			groupByNotSupported: 'Aggiungi righe su richiesta richiede una configurazione diversa. Raggruppa per dovrebbe essere disabilitato.',
			pagingNotSupported: 'Aggiungi righe su richiesta richiede una configurazione diversa. La paginazione deve essere disabilitata.',
			cellMergingNotSupported: "Aggiungi righe su richiesta richiede una configurazione diversa. L'unione di celle deve essere disabilitata.",
			virtualizationNotSupported: 'Aggiungi righe su richiesta richiede una configurazione diversa. La virtualizzazione deve essere disabilitata.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.it.igGridResponsive = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			fixedVirualizationNotSupported: 'La funzionalità Responsive richiede un\'impostazione di virtualizzazione diversa. virtualizationMode deve essere impostato su "continuous".'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.it.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} non può essere modificato dopo l'inizializzazione. Il valore deve essere impostato durante l'inizializzazione.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Le intestazioni a più colonne richiedono una configurazione diversa. columnVirtualization deve essere disabilitato.',
			cannotExpandMultiColumnHeader: "L'intestazione a più colonne supera la larghezza massima consentita dell'area fissa e pertanto non può essere espansa",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: "Dovresti visualizzare almeno una colonna quando espandi o comprimi un'intestazione a più colonne.",
			collapsedColumnIconTooltip: "Espandi",
			expandedColumnIconTooltip: "Comprimi"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.it.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.it.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.it.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.it.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.it.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.it.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.it.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.it.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.it.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.it.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.it.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.it.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.it.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.it.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.it.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.it.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.it.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.it.HierarchicalGrid;
	return $.ig.locale.it;
}));// REMOVE_FROM_COMBINED_FILES