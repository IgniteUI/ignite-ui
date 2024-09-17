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
	$.ig.locale.tr = $.ig.locale.tr || {};

	$.ig.Grid = $.ig.Grid || {};
	$.ig.locale.tr.Grid = {
			noSuchWidget: "{featureName} tanınmadı. Böyle bir özelliğin var olduğunu ve yazımın doğru olduğunu doğrulayın.",
			autoGenerateColumnsNoRecords: "autoGenerateColumns etkinleştirildi, ancak veri kaynağında kayıt yok. Sütunları belirleyebilmek için kayıtlarla bir veri kaynağı yükleyin.",
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			optionChangeNotScrollingGrid: "Başlangıçta kılavuzunuz kaydırılmadığından ve tam yeniden oluşturma gerekeceğinden {optionName} başlatıldıktan sonra düzenlenemez. Bu seçenek, başlatma sırasında ayarlanmalıdır.",
			widthChangeFromPixelsToPercentagesNotSupported: "Kılavuzun dinamik olarak seçenek genişliği pikselden yüzdeye değiştirilemez.",
			widthChangeFromPercentagesToPixelsNotSupported: "Kılavuzun dinamik olarak seçenek genişliği yüzdeden piksele değiştirilemez.",
			noPrimaryKeyDefined: "Kılavuz için tanımlanmış birincil anahtar yoktur. Kılavuz Düzenleme gibi özellikleri kullanmak için bir birincil anahtar tanımlayın.",
			indexOutOfRange: "Belirtilen satır dizini aralık dışında. 0 ile {max} arasında bir satır dizini sağlanmalıdır.",
			noSuchColumnDefined: "Belirtilen sütun anahtarı geçerli değil. Tanımlanmış kılavuz sütunlarından birinin anahtarıyla eşleşen bir sütun anahtarı sağlanmalıdır.",
			columnIndexOutOfRange: "Belirtilen sütun dizini aralık dışında. 0 ile {max} arasında bir sütun dizini sağlanmalıdır.",
			recordNotFound: "Veri görünümünde {id} kimliğine sahip bir kayıt bulunamadı. Arama için kullanılan kimliği doğrulayın ve gerekirse ayarlayın.",
			columnNotFound: "{Key} anahtarına sahip bir sütun bulunamadı. Arama için kullanılan anahtarı doğrulayın ve gerekirse ayarlayın.",
			colPrefix: "Sütun ",
			columnVirtualizationRequiresWidth: "Sanallaştırma ve columnVirtualization, kılavuzun veya sütunlarının genişliğinin ayarlanmasını gerektirir. Kılavuz genişliği, defaultColumnWidth veya her sütunun genişliği için bir değer girin.",
			virtualizationRequiresHeight: "Sanallaştırma, kılavuz yüksekliğinin ayarlanmasını gerektirir. Kılavuz yüksekliği için bir değer sağlanmalıdır.",
			colVirtualizationDenied: "columnVirtualization farklı bir sanallaştırma modu ayarı gerektirir. Sanallaştırma modu 'fixed' olarak ayarlanmalıdır.",
			noColumnsButAutoGenerateTrue: "autoGenerateColumns devre dışı bırakıldı ve kılavuz için hiçbir sütun tanımlanmadı. AutoGenerateColumns'u etkinleştirin veya sütunları manuel olarak belirtin.",
			//templatingEnabledButNoTemplate: "JQueryTemplating'i etkinleştirmek yalnızca bir şablon tanımlandığında çalışır. Şablon, rowTemplate seçeneği ile ayarlanmalıdır.",
			expandTooltip: "Satırı Genişlet",
			collapseTooltip: "Satırı Daralt",
			movingNotAllowedOrIncompatible: "Belirtilen sütun taşınamadı. Böyle bir sütunun var olduğunu ve son konumunun sütun düzenini bozmayacağını doğrulayın.",
			allColumnsHiddenOnInitialization: "Başlatma sırasında tüm sütunlar gizlenemez. En az bir sütun görünür olarak yapılandırılmalıdır.",
			virtualizationNotSupportedWithAutoSizeCols: "Sanallaştırma, '*' seçeneğinden farklı bir sütun genişliği yapılandırması gerektirir. Sütun genişliği piksel cinsinden bir sayı olarak ayarlanmalıdır.",
			columnVirtualizationNotSupportedWithPercentageWidth: "Sütun sanallaştırma, farklı bir kılavuz genişliği yapılandırması gerektirir. Sütun genişliği piksel cinsinden bir sayı olarak ayarlanmalıdır.",
			mixedWidthsNotSupported: "Tüm sütunların genişliklerinin aynı şekilde ayarlanması gerekir. Tüm sütun genişliklerini yüzde olarak veya piksel cinsinden sayı olarak ayarlayın.",
			multiRowLayoutColumnError: "{key1} anahtarına sahip sütun, Çok Satırlı Düzene eklenemedi çünkü düzen içindeki yeri şu anahtarın bulunduğu sütun tarafından alındı: {key2}.",
			multiRowLayoutNotComplete: "Çok Satırlı Düzen tamamlanmadı. Sütun tanımı, boşlukları olan ve doğru şekilde işlenemeyen bir düzen oluşturur.",
			multiRowLayoutMixedWidths: "Çok Satırlı Düzende karışık genişlikler (yüzde ve pikseller) desteklenmez. Lütfen tüm sütun genişliklerini piksel veya yüzde olarak tanımlayın. ",
			multiRowLayoutHidingNotSupported: "Çok Satırlı Düzen gizli sütunları desteklemez. Lütfen gizli sütunları sütun tanımlarından kaldırın.",
			scrollableGridAreaNotVisible: "Sabit üstbilgi ve altbilgi alanları, mevcut kılavuz yüksekliğinden daha büyük. Kaydırılabilir alan görünmüyor. Lütfen daha büyük bir kılavuz yüksekliği ayarlayın.",
			featureNotSupportedWithMRL: "{featureName}, Çok Satırlı Düzen ile desteklenmez. Lütfen özelliği özellikler listesinden kaldırın.",
			editorTypeCannotBeDetermined: 'Güncelleme, sütun için kullanılacak düzenleyicinin türünü doğru şekilde belirlemek için yeterli bilgiye sahip değildi: '
	};

	$.ig.HierarchicalGrid = $.ig.HierarchicalGrid || {};
	$.ig.locale.tr.HierarchicalGrid = {
		noPrimaryKey: "igHierarchicalGrid, bir birincil anahtarın tanımlanmasını gerektirir. Bir birincil anahtar sağlanmalıdır.",
		expandTooltip: "Satırı Genişlet",
		collapseTooltip: "Satırı Daralt"
	};

	$.ig.GridFeatureChooser = $.ig.GridFeatureChooser || {};
	$.ig.locale.tr.GridFeatureChooser = {
		featureChooserTooltip: "Özellik seçici"
	};

	$.ig.GridFiltering = $.ig.GridFiltering || {};

	$.ig.locale.tr.GridFiltering = {
		    optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			startsWithNullText: "Başlangıcı…",
			endsWithNullText: "Sonu...",
			containsNullText: "İçerir ...",
			doesNotContainNullText: "İçermez...",
			equalsNullText: "Eşittir...",
			doesNotEqualNullText: "Eşit değildir…",
			greaterThanNullText: "Büyüktür…",
			lessThanNullText: "Küçüktür…",
			greaterThanOrEqualToNullText: "Büyüktür veya eşittir…",
			lessThanOrEqualToNullText: "Küçüktür veya eşittir…",
			onNullText: "Şu günde…",
			notOnNullText: "Şu günde değil…",
			afterNullText: "Sonra",
			beforeNullText: "Önce",
			emptyNullText: "Boş",
			notEmptyNullText: "Boş değil",
			nullNullText: "Geçersiz",
			notNullNullText: "Geçersiz değil",
			emptyLabel: "Boş",
			notEmptyLabel: "Boş değil",
			nullLabel: "Geçersiz",
			notNullLabel: "Geçersiz değil",
			startsWithLabel: "Başlangıcı…",
			endsWithLabel: "Sonu",
			containsLabel: "İçerir",
			doesNotContainLabel: "İçermez",
			equalsLabel: "Eşittir",
			doesNotEqualLabel: "Eşit değildir",
			greaterThanLabel: "Büyüktür",
			lessThanLabel: "Küçüktür",
			greaterThanOrEqualToLabel: "Büyüktür veya eşittir",
			lessThanOrEqualToLabel: "Küçüktür veya eşittir",
			trueLabel: "Doğru",
			falseLabel: "Yanlış",
			afterLabel: "Sonra",
			beforeLabel: "Önce",
			todayLabel: "Bugün",
			yesterdayLabel: "Dün",
			thisMonthLabel: "Bu ay",
			lastMonthLabel: "Geçen ay",
			nextMonthLabel: "Gelecek ay",
			thisYearLabel: "Bu yıl",
			lastYearLabel: "Geçen yıl",
			nextYearLabel: "Gelecek yıl",
			atLabel: "Şu zaman",
			atNullText: "Şu zaman…",
			notAtLabel: "Şu zamanda değil",
			notAtNullText: "Şu zamanda değil...",
			atBeforeLabel: "Şu zamanda veya öncesinde",
			atBeforeNullText: "Şu zamanda veya öncesinde…",
			atAfterLabel: "Şu zamanda veya sonrasında",
			atAfterNullText: "Şu zamanda veya sonrasında…",
			clearLabel: "Filtreyi Temizle",
			noFilterLabel: "Hayır",
			onLabel: "Şu günde",
			notOnLabel: "Şu günde değil",
			advancedButtonLabel: "Gelişmiş",
			filterDialogCaptionLabel: "Gelişmiş Filtre",
			filterDialogConditionLabel1: "Eşleşen kayıtları göster ",
			filterDialogConditionLabel2: " aşağıdaki kriterlerden",
			filterDialogConditionDropDownLabel: "Filtreleme koşulu",
			filterDialogOkLabel: "Arama",
			filterDialogCancelLabel: "İptal",
			filterDialogAnyLabel: "HERHANGİ BİRİ",
			filterDialogAllLabel: "TÜMÜ",
			filterDialogAddLabel: "Ekle",
			filterDialogErrorLabel: "Desteklenen maksimum filtre sayısına ulaştınız.",
			filterDialogCloseLabel: "Filtreleme iletişim kutusunu kapat",
			filterSummaryTitleLabel: "Arama Sonuçları",
			filterSummaryTemplate: "${matches} eşleşen kayıt",
			filterDialogClearAllLabel: "TÜMÜNÜ Temizle",
			filterEditorLabel: "${columnName} sütunu için ${editorType} filtreleme düzenleyicisi",
			tooltipTemplate: "${condition} filtresi uygulandı",
			dropDownButtonLabel: "Filtreleme açılır menüsünü aç/kapat",
			advancedFilterButtonLabel: "Gelişmiş filtreleme iletişim kutusunu aç",
			// M.H. 13 Oct. 2011 Fix for bug #91007
			featureChooserText: "Filtreyi Gizle",
			featureChooserTextHide: "Filtreyi Göster",
			// M.H. 17 Oct. 2011 Fix for bug #91007
			featureChooserTextAdvancedFilter: "Gelişmiş Filtre",
			virtualizationSimpleFilteringNotAllowed: "Sütun sanallaştırma, farklı türde bir filtreleme gerektirir. Filtreleme modunu 'advanced' olarak ayarlayın veya advancedModeEditorsVisible'ı devre dışı bırakın",
			multiRowLayoutSimpleFilteringNotAllowed: "Çok Satırlı Düzen, farklı türde bir filtreleme gerektirir. Filtreleme modunu 'advanced' olarak ayarlayın",
			featureChooserNotReferenced: "Özellik Seçici'ye ilişkin bir referans eksik. infragistics.ui.grid.featurechooser.js'yi projenize ekleyin, bir yükleyici veya birleştirilmiş komut dosyalarından birini kullanın.",
			conditionListLengthCannotBeZero: "ColumnSettings'deki conditionList dizisi boş. conditionList için uygun bir dizi sağlanmalıdır.",
			conditionNotValidForColumnType: "'{0}' koşulu, mevcut yapılandırma için geçerli değil. {1} sütun türüne uygun bir koşulla değiştirilmelidir.",
			defaultConditionContainsInvalidCondition: "'{0}' sütunu için defaultExpression, izin verilmeyen bir koşul içeriyor. {0} sütun türüne uygun bir koşulla değiştirilmelidir.",
			initialConditionIsNotInTheConditionsListArrayOrIsNotInTheDefaultConditions: "{0}' sütunu için columnSettings'de ayarlanan ilk koşul varsayılandan (veya özel koşullardan) değil veya columnSettings'de ayarlanan conditionList dizisinde kullanılamaz. Lütfen geçerli bir koşul uygulayın."
	};

	$.ig.GridGroupBy = $.ig.GridGroupBy || {};

	$.ig.locale.tr.GridGroupBy = {
			optionChangeNotSupported: "{optionName} cannot be edited after initialization. Değeri, başlatma sırasında ayarlanmalıdır.",
			emptyGroupByAreaContent: "Buraya bir sütun veya Gruplama Ölçütü için {0} sürükleyin",
			emptyGroupByAreaContentSelectColumns: "sütunları seç",
			emptyGroupByAreaContentSelectColumnsCaption: "sütunları seç",
			expandTooltip: "Gruplanmış Satırı Genişlet",
			collapseTooltip: "Gruplanmış Satırı Daralt",
			removeButtonTooltip: "Gruplanmış Sütunu Kaldır",
			modalDialogCaptionButtonDesc: "Artan düzende sırala",
			modalDialogCaptionButtonAsc: "Azalan düzende sırala",
			modalDialogCaptionButtonUngroup: "Grubu çöz",
			modalDialogGroupByButtonText: "Gruplama Ölçütü",
			modalDialogCaptionText: 'Gruba Ekleme Ölçütü',
			modalDialogDropDownLabel: 'Gösterilen:',
			modalDialogClearAllButtonLabel: 'TÜMÜNÜ Temizle',
			modalDialogRootLevelHierarchicalGrid: 'Kök',
			modalDialogDropDownButtonCaption: "Göster/Gizle",
			modalDialogButtonApplyText: 'Uygula',
			modalDialogButtonCancelText: 'İptal',
			fixedVirualizationNotSupported: "Gruplama Ölçütü, başka bir sanallaştırma ayarı gerektirir. VirtualizationMode, 'continuous' olarak ayarlanmalıdır.",
			summaryRowTitle: 'Gruplama özeti satırı',
			summaryIconTitle: "{0} için özet: {1}"
	};

	$.ig.GridHiding = $.ig.GridHiding || {};

	$.ig.locale.tr.GridHiding = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			columnChooserDisplayText: "Sütun Seçici",
			hiddenColumnIndicatorTooltipText: "Gizli Sütunlar",
			columnHideText: "Gizle",
			columnChooserCaptionLabel: "Sütun Seçici",
			//columnChooserCheckboxesHeader: "Görünüm",
			//columnChooserColumnsHeader: "Sütun",
			columnChooserCloseButtonTooltip: "Kapat",
			hideColumnIconTooltip: "Gizle",
			featureChooserNotReferenced: "Özellik Seçici'ye ilişkin bir referans eksik. infragistics.ui.grid.featurechooser.js'yi projenize ekleyin veya birleştirilmiş komut dosyalarından birini kullanın.",
			columnChooserShowText: "Göster",
			columnChooserHideText: "Gizle",
			columnChooserResetButtonLabel: "Sıfırla",
			columnChooserButtonApplyText: 'Uygula',
			columnChooserButtonCancelText: 'İptal'
	};

	$.ig.GridResizing = $.ig.GridResizing || {};

	$.ig.locale.tr.GridResizing = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			noSuchVisibleColumn: "Belirtilen anahtar için görünür bir sütun yok. showColumn() yöntemi, yeniden boyutlandırmaya çalışılmadan önce sütunda kullanılmalıdır.",
			resizingAndFixedVirtualizationNotSupported: "Sütunların yeniden boyutlandırılması, farklı bir sanallaştırma ayarı gerektirir. RowVirtualization'ı kullanın ve sanallaştırma modunu 'continuous' olarak ayarlayın."
	};

	$.ig.GridPaging = $.ig.GridPaging || {};

	$.ig.locale.tr.GridPaging = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			pageSizeDropDownLabel: "Göster ",
			pageSizeDropDownTrailingLabel: "kayıt",
			//pageSizeDropDownTemplate: "${dropdown} kayıtlarını göster",
			nextPageLabelText: "Sonraki",
			prevPageLabelText: "Önceki",
			firstPageLabelText: "",
			lastPageLabelText: "",
			currentPageDropDownLeadingLabel: "Sf",
			currentPageDropDownTrailingLabel: "/ ${count}",
			//currentPageDropDownTemplate: "Sf ${dropdown}/${count}",
			currentPageDropDownTooltip: "Sayfa dizini seçin",
			pageSizeDropDownTooltip: "Sayfa başına kayıt sayısını seçin",
			pagerRecordsLabelTooltip: "Mevcut kayıt aralığı",
			prevPageTooltip: "Önceki sayfa",
			nextPageTooltip: "Sonraki sayfa",
			firstPageTooltip: "İlk sayfa",
			lastPageTooltip: "Son sayfa",
			pageTooltipFormat: "Sayfa ${index}",
			pagerRecordsLabelTemplate: "${startRecord} - ${endRecord} of ${recordCount} kayıt",
			invalidPageIndex: "Belirtilen sayfa dizini geçerli değil. 0'a eşit veya 0'dan büyük ve toplam sayfa sayısından küçük bir sayfa dizini sağlayın."
	};

	$.ig.GridSelection = $.ig.GridSelection || {};

	$.ig.locale.tr.GridSelection = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			persistenceImpossible: "Kalıcı seçim, farklı bir konfigürasyon gerektirir. Kılavuzun birincil anahtar seçeneği yapılandırılmalıdır."
	};

	$.ig.GridRowSelectors = $.ig.GridRowSelectors || {};

	$.ig.locale.tr.GridRowSelectors = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			selectionNotLoaded: "igGridSelection başlatılmadı. Kılavuz için seçim etkinleştirilmelidir.",
			columnVirtualizationEnabled: "Satır Seçiciler farklı bir sanallaştırma ayarı gerektirir. RowVirtualization'ı kullanın veya sanallaştırma modunu 'continuous' olarak ayarlayın.",
			selectedRecordsText: "${checked} kayıt seçtiniz.",
			deselectedRecordsText: "${unchecked} kaydın seçimini kaldırdınız.",
			selectAllText: "${totalRecordsCount} kaydın tümünü seçin",
			deselectAllText: "${totalRecordsCount} kaydın tümünün seçimini kaldırın",
			requireSelectionWithCheckboxes: "Onay kutuları etkinleştirildiğinde seçim gereklidir"
	};

	$.ig.GridSorting = $.ig.GridSorting || {};

	$.ig.locale.tr.GridSorting = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			sortedColumnTooltip: '${direction} sıralandı',
			unsortedColumnTooltip: 'Sütunu sırala',
			ascending: 'artan',
			descending: 'azalan',
			modalDialogSortByButtonText: 'Sıralama ölçütü',
			modalDialogResetButton: "Sıfırla",
			modalDialogCaptionButtonDesc: "Azalan düzende sıralamak için tıklayın",
			modalDialogCaptionButtonAsc: "Artan düzende sıralamak için tıklayın",
			modalDialogCaptionButtonUnsort: "Sıralamayı kaldırmak için tıklayın",
			featureChooserText: "Birden Çok Sırala",
			modalDialogCaptionText: "Birden Çok Sırala",
			modalDialogButtonApplyText: 'Uygula',
			modalDialogButtonCancelText: 'İptal',
			sortingHiddenColumnNotSupport: 'Belirtilen sütun gizli olduğu için sıralanamadı. Sıralamaya çalışmadan önce üzerinde showColumn() yöntemini kullanın.',
			featureChooserSortAsc: 'Artan düzende sırala',
			featureChooserSortDesc: 'Azalan düzende sırala'
			//modalDialogButtonSlideCaption: "Sıralanmış sütunları göstermek/gizlemek için tıklayın"
	};

	$.ig.GridSummaries = $.ig.GridSummaries || {};

	$.ig.locale.tr.GridSummaries = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			featureChooserText: "Özetleri Gizle",
			featureChooserTextHide: "Özetleri Göster",
			dialogButtonOKText: 'Tamam',
			dialogButtonCancelText: 'iptal',
			emptyCellText: '',
			summariesHeaderButtonTooltip: 'Özetleri göster/gizle',
			// M.H. 13 Oct. 2011 Fix for bug 91008
			defaultSummaryRowDisplayLabelCount: 'Sayım',
			defaultSummaryRowDisplayLabelMin: 'Min',
			defaultSummaryRowDisplayLabelMax: 'Maks',
			defaultSummaryRowDisplayLabelSum: 'Toplam',
			defaultSummaryRowDisplayLabelAvg: 'Ort.',
			defaultSummaryRowDisplayLabelCustom: 'Özel',
			calculateSummaryColumnKeyNotSpecified: "Sütun anahtarı eksik. Özetleri hesaplamak için bir sütun anahtarı belirtilmelidir.",
			featureChooserNotReferenced: "Özellik Seçici'ye ilişkin bir referans eksik. infragistics.ui.grid.featurechooser.js'yi projenize ekleyin veya birleştirilmiş komut dosyalarından birini kullanın."
	};

	$.ig.GridUpdating = $.ig.GridUpdating || {};

	$.ig.locale.tr.GridUpdating = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			doneLabel: 'Bitti',
			doneTooltip: 'Düzenlemeyi ve güncellemeyi durdurun',
			cancelLabel: 'İptal',
			cancelTooltip: 'Güncellemeden düzenlemeyi durdurun',
			addRowLabel: 'Yeni satır ekle',
			addRowTooltip: 'Yeni bir satır eklemeye başlayın',
			deleteRowLabel: 'Satırı sil',
			deleteRowTooltip: 'Satırı sil',
			igTextEditorException: 'Şu anda kılavuzdaki dizgi sütunlarını güncellemek mümkün değildir. Önce ui.igTextEditor yüklenmelidir.',
			igNumericEditorException: 'Kılavuzdaki sayısal sütunları güncellemek şu anda mümkün değildir. Önce ui.igNumericEditor yüklenmelidir.',
			igCheckboxEditorException: 'Kılavuzdaki onay kutusu sütunlarını güncellemek şu anda mümkün değildir. Önce ui.igCheckboxEditor yüklenmelidir.',
			igCurrencyEditorException: 'Kılavuzda para birimi biçimiyle sayısal sütunları güncellemek şu anda mümkün değildir. Önce ui.igCurrencyEditor yüklenmelidir.',
			igPercentEditorException: 'Kılavuzdaki yüzde biçimiyle sayısal sütunları güncellemek şu anda mümkün değildir. Önce ui.igPercentEditor yüklenmelidir.',
			igDateEditorException: 'Kılavuzdaki tarih sütunlarının güncellenmesi şu anda mümkün değildir. Önce ui.igDateEditor yüklenmelidir.',
			igDatePickerException: 'Kılavuzdaki tarih sütunlarının güncellenmesi şu anda mümkün değildir. Önce ui.igDatePicker yüklenmelidir.',
			igTimePickerException: 'Kılavuzdaki tarih sütunlarının güncellenmesi şu anda mümkün değildir. Önce ui.igTimePicker yüklenmelidir.',
			igComboException: 'Şu anda şebekede bir combo kullanmak mümkün değildir. Önce ui.igCombo yüklenmelidir.',
			igRatingException: 'Kılavuzda düzenleyici olarak igRating kullanmak şu anda mümkün değildir. Önce ui.igRating yüklenmelidir.',
			igValidatorException: 'İgGridUpdating\'de tanımlanan seçeneklerle doğrulamayı desteklemek şu anda mümkün değildir. Önce ui.igValidator yüklenmelidir.',
			noPrimaryKeyException: 'Bir satır silindikten sonra güncelleme işlemlerini desteklemek için, uygulamanın igGrid seçeneklerinde primaryKey\'i tanımlaması gerekir.',
			hiddenColumnValidationException: 'Doğrulaması etkinleştirilmiş gizli bir sütunu olan satır düzenlenemez.',
			dataDirtyException: 'Kılavuz, verilerin işlenmesini etkileyebilecek bekleyen işlemlere sahip. Uygulama istisnayı önlemek için igGrid\'in autoCommit seçeneğini etkinleştirebilir veya igGridUpdating\'in dataDirty olayını işlemesi ve yanlış vermesi gerekir. Uygulama bu olayı işlerken igGrid\'de commit() verisi de yapabilir.',
			recordOrPropertyNotFoundException: 'Belirtilen kayıt veya özellik bulunamadı. Aramanız için kriterleri doğrulayın ve gerekirse ayarlayın.',
			rowUpdatingNotSupportedWithColumnVirtualization: 'EditMode ile güncelleme: "row" farklı konfigürasyon gerektirir. columnVirtualization devre dışı bırakılmalıdır.',
			rowEditDialogCaptionLabel: 'Satır verilerini düzenleyin',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Gezinme, farklı bir yapılandırma gerektirir. editMode, 'cell' veya 'row' olarak ayarlanmalıdır",
			columnNotFound: "Belirtilen sütun anahtarı, görünür sütunların koleksiyonunda bulunamadı veya belirtilen dizin aralık dışındaydı.",
			rowOrColumnSpecifiedOutOfView: "Belirtilen satırı veya sütunu düzenlemek şu anda mümkün değildir. Mevcut sayfada ve sanallaştırma çerçevesinde görüntülenmelidir.",
			editingInProgress: "Şu anda bir satır veya hücre düzenleniyor. Mevcut düzenleme bitmeden başka bir güncelleme prosedürü başlayamaz.",
			undefinedCellValue: 'Tanımsız, hücre değeri olarak ayarlanamaz.',
			addChildTooltip: 'Alt satır ekle',
			multiRowGridNotSupportedWithCurrentEditMode: "Kılavuzda Çok Satırlı Düzen etkinleştirildiğinde, yalnızca iletişim kutusu düzenleme modu desteklenir.",
			virtualizationNotSupportedWithoutAutoCommit: " AutoCommit false olarak ayarlıyken Güncelleme ve Sanallaştırmanın etkinleştirilmesi desteklenmez. Lütfen kılavuzun autoCommit seçeneğini doğru olarak ayarlayın."
	};

	$.ig.CellMerging = $.ig.CellMerging || {};

	$.ig.locale.tr.CellMerging = {
		optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
		mergeStrategyNotAFunction: "Belirtilen mergeStrategy, önceden tanımlanmış geçerli bir değer olarak tanınmıyor veya bu ada sahip bir işlev bulunamadı."
	};

	$.ig.ColumnMoving = $.ig.ColumnMoving || {};
	
	$.ig.locale.tr.ColumnMoving = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			movingDialogButtonApplyText: 'Uygula',
			movingDialogButtonCancelText: 'İptal',
			movingDialogCaptionButtonDesc: 'Aşağı Taşı',
			movingDialogCaptionButtonAsc: 'Yukarı Taşı',
			movingDialogCaptionText: 'Sütunları Taşı',
			movingDialogDisplayText: 'Sütunları Taşı',
			movingDialogDropTooltipText: "Buraya taşı",
			movingDialogCloseButtonTitle: 'Hareketli iletişim kutusunu kapat',
			dropDownMoveLeftText: 'Sola taşı',
			dropDownMoveRightText: 'Sağa taşı',
			dropDownMoveFirstText: 'İlk taşı',
			dropDownMoveLastText: 'Son taşı',
			featureChooserNotReferenced: 'Özellik Seçici\'ye ilişkin bir referans eksik. infragistics.ui.grid.featurechooser.js\'yi projenize ekleyin veya birleştirilmiş komut dosyalarından birini kullanın.',
			movingToolTipMove: 'Taşı',
			featureChooserSubmenuText: 'Taşıma Hedefi',
			columnVirtualizationEnabled: "Sütun Taşıma, farklı bir sanallaştırma ayarı gerektirir. RowVirtualization'ı kullanın veya sanallaştırma modunu 'continuous' olarak ayarlayın."
	};

	$.ig.ColumnFixing = $.ig.ColumnFixing || {};
	
	$.ig.locale.tr.ColumnFixing = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			headerFixButtonText: 'Bu sütunu sabitle',
			headerUnfixButtonText: 'Bu sütunun sabitlemesini kaldır',
			featureChooserTextFixedColumn: 'Sütunu sabitle',
			featureChooserTextUnfixedColumn: 'Sütunun sabitlemesini kaldır',
			groupByNotSupported: 'Sütun Sabitleme farklı bir konfigürasyon gerektirir. Gruplama Ölçütü işlevi devre dışı bırakılmalıdır.',
			virtualizationNotSupported: 'Sütun Sabitleme, farklı bir sanallaştırma ayarı gerektirir. Bunun yerine rowVirtualization kullanılmalıdır.',
			columnVirtualizationNotSupported: 'Sütun Sabitleme, farklı bir sanallaştırma ayarı gerektirir. columnVirtualization devre dışı bırakılmalıdır.',
			columnMovingNotSupported: 'Sütun Sabitleme farklı bir konfigürasyon gerektirir. Sütun Taşıma devre dışı bırakılmalıdır.',
			hidingNotSupported: 'Sütun Sabitleme farklı bir konfigürasyon gerektirir. Gizleme işlevi devre dışı bırakılmalıdır.',
			hierarchicalGridNotSupported: 'igHierarchicalGrid, Sütun Sabitlemeyi desteklemez. Sütun Sabitleme devre dışı bırakılmalıdır.',
			responsiveNotSupported: 'Sütun Sabitleme farklı bir konfigürasyon gerektirir. Duyarlı işlevsellik devre dışı bırakılmalıdır.',
			noGridWidthNotSupported: 'Sütun Sabitleme farklı bir konfigürasyon gerektirir. Kılavuz genişliği ya yüzde olarak ya da piksel cinsinden sayı olarak ayarlanmalıdır.',
			gridHeightInPercentageNotSupported: 'Sütun Sabitleme farklı bir konfigürasyon gerektirir. Kılavuz yüksekliği piksel cinsinden ayarlanmalıdır.',
			defaultColumnWidthInPercentageNotSupported: "Sütun Sabitleme farklı bir konfigürasyon gerektirir. Varsayılan sütun genişliği piksel cinsinden bir sayı olarak ayarlanmalıdır.",
			columnsWidthShouldBeSetInPixels: 'Sütun Sabitleme, farklı bir sütun genişliği ayarı gerektirir. {Key} anahtarına sahip sütunun genişliği piksel cinsinden ayarlanmalıdır.',
			unboundColumnsNotSupported: 'Sütun Sabitleme farklı bir konfigürasyon gerektirir. Bağlantısız Sütunlar devre dışı bırakılmalıdır.',
			excelNavigationNotSupportedWithCurrentEditMode: "Excel Gezinme, farklı bir yapılandırma gerektirir. editMode 'cell' veya 'row' olarak ayarlanmalıdır.",
			initialFixingNotApplied: 'Anahtarlı sütun için ilk düzeltme uygulanamadı: {0}. Sebep: {1}', // {0} is placeholder for columnKey, {1} error message
			setOptionGridWidthException: 'Seçenek kılavuz genişliği için yanlış değer. Sabitlenmemiş sütunların görünür alanının sabit sütun genişliği olduğunda, minimalVisibleAreaWidth değerinden büyük veya bu değere eşit olmalıdır.',
			noneError: 'Kılavuz konfigürasyonunuz başarılı!',
			notValidIdentifierError: 'Belirtilen sütun anahtarı geçerli değil. Tanımlanmış kılavuz sütunlarından birinin anahtarıyla eşleşen bir sütun anahtarı sağlayın.',
			fixingRefusedError: 'Bu sütunun sabitlenmesi şu anda desteklenmemektedir. Başka bir görünür sütunun düzeltmesini kaldırın veya önce herhangi bir gizli sabitlenmemiş sütunda showColumn() yöntemini kullanın.',
			fixingRefusedMinVisibleAreaWidthError: 'Bu sütun sabitlenemez. Genişliği, kılavuzdaki bir sütunu sabitlemek için mevcut alanı aşıyor.',
			alreadyHiddenError: 'Bu sütunun sabitlenmesi/sabitlemesinin kaldırılması şu anda mümkün değildir. ShowColumn() yöntemi ilk olarak sütunda kullanılmalıdır.',
			alreadyUnfixedError: 'Bu sütunun sabitlenmesi zaten kaldırıldı.',
			alreadyFixedError: 'Bu sütun zaten sabitlendi.',
			unfixingRefusedError: 'Bu sütunun sabitlenmesi şu anda mümkün değildir. ShowColumn() yöntemi, önce herhangi bir gizli sabit sütunda kullanılmalıdır.',
			targetNotFoundError: '{Key} anahtarına sahip hedef sütun bulunamadı. Arama için kullanılan anahtarı doğrulayın ve gerekirse ayarlayın.'
	};

	$.ig.GridAppendRowsOnDemand = $.ig.GridAppendRowsOnDemand || {};

	$.ig.locale.tr.GridAppendRowsOnDemand = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			loadMoreDataButtonText: 'Daha fazla veri yükle',
			appendRowsOnDemandRequiresHeight: 'İstek Üzerine Satır Ekle, farklı bir yapılandırma gerektirir. Kılavuz yüksekliği ayarlanmalıdır.',
			groupByNotSupported: 'İstek Üzerine Satır Ekle, farklı bir yapılandırma gerektirir. Gruplama Ölçütü devre dışı bırakılmalıdır.',
			pagingNotSupported: 'İstek Üzerine Satır Ekle, farklı bir yapılandırma gerektirir. Çağrı devre dışı bırakılmalıdır.',
			cellMergingNotSupported: 'İstek Üzerine Satır Ekle, farklı bir yapılandırma gerektirir. Hücre Birleştirme devre dışı bırakılmalıdır.',
			virtualizationNotSupported: 'İstek Üzerine Satır Ekle, farklı bir yapılandırma gerektirir. Sanallaştırma devre dışı bırakılmalıdır.'
	};

	$.ig.igGridResponsive = $.ig.igGridResponsive || {};

	$.ig.locale.tr.igGridResponsive = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			fixedVirualizationNotSupported: 'Duyarlı işlevsellik, farklı bir sanallaştırma ayarı gerektirir. sanallaştırma modu "continuous" olarak ayarlanmalıdır.'
	};

	$.ig.igGridMultiColumnHeaders = $.ig.igGridMultiColumnHeaders || {};

	$.ig.locale.tr.igGridMultiColumnHeaders = {
			optionChangeNotSupported: "{optionName} başlatıldıktan sonra düzenlenemez. Değeri, başlatma sırasında ayarlanmalıdır.",
			multiColumnHeadersNotSupportedWithColumnVirtualization: 'Çok sütunlu başlıklar farklı bir yapılandırma gerektirir. columnVirtualization devre dışı bırakılmalıdır.',
			cannotExpandMultiColumnHeader: "Çok Sütunlu başlık, izin verilen maksimum sabit alan genişliğini aşıyor ve bu nedenle genişletilemez",
			atLeastOneColumnShouldBeShownWhenCollapseOrExpand: 'Çok sütunlu bir başlığı genişlettiğinizde veya daralttığınızda gösterilen en az bir sütununuz olmalıdır.',
			collapsedColumnIconTooltip: "Genişlet",
			expandedColumnIconTooltip: "Daralt"
	};
	
	
	$.ig.Grid.locale = $.ig.Grid.locale || $.ig.locale.tr.Grid;
	$.ig.GridFiltering.locale = $.ig.GridFiltering.locale || $.ig.locale.tr.GridFiltering;
	$.ig.GridGroupBy.locale = $.ig.GridGroupBy.locale || $.ig.locale.tr.GridGroupBy;
	$.ig.GridHiding.locale = $.ig.GridHiding.locale || $.ig.locale.tr.GridHiding;
	$.ig.GridResizing.locale = $.ig.GridResizing.locale || $.ig.locale.tr.GridResizing;
	$.ig.GridPaging.locale = $.ig.GridPaging.locale || $.ig.locale.tr.GridPaging;
	$.ig.GridSelection.locale = $.ig.GridSelection.locale || $.ig.locale.tr.GridSelection;
	$.ig.GridRowSelectors.locale = $.ig.GridRowSelectors.locale || $.ig.locale.tr.GridRowSelectors;
	$.ig.GridSorting.locale = $.ig.GridSorting.locale || $.ig.locale.tr.GridSorting;
	$.ig.GridSummaries.locale = $.ig.GridSummaries.locale || $.ig.locale.tr.GridSummaries;
	$.ig.GridUpdating.locale = $.ig.GridUpdating.locale || $.ig.locale.tr.GridUpdating;
	$.ig.CellMerging.locale = $.ig.CellMerging.locale || $.ig.locale.tr.CellMerging;
	$.ig.ColumnMoving.locale = $.ig.ColumnMoving.locale || $.ig.locale.tr.ColumnMoving;
	$.ig.ColumnFixing.locale = $.ig.ColumnFixing.locale || $.ig.locale.tr.ColumnFixing;
	$.ig.GridAppendRowsOnDemand.locale = $.ig.GridAppendRowsOnDemand.locale || $.ig.locale.tr.GridAppendRowsOnDemand;
	$.ig.igGridResponsive.locale = $.ig.igGridResponsive.locale || $.ig.locale.tr.igGridResponsive;
	$.ig.igGridMultiColumnHeaders.locale = $.ig.igGridMultiColumnHeaders.locale || $.ig.locale.tr.igGridMultiColumnHeaders;
	$.ig.HierarchicalGrid.locale = $.ig.HierarchicalGrid.locale || $.ig.locale.tr.HierarchicalGrid;
	return $.ig.locale.tr;
}));// REMOVE_FROM_COMBINED_FILES