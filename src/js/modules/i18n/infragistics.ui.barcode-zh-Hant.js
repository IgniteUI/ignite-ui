/*!@license
* Infragistics.Web.ClientUI Barcode localization resources <build_number>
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
	$.ig.locale['zh-Hant'] = $.ig.locale['zh-Hant'] || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale['zh-Hant'].Barcode = {
			aILength: "AI 至少應有 2 位數字。",
			badFormedUCCValue: "UCC 條形碼的數據屬性值格式不正確。它看起來應該像 (AI)GTIN。",
			code39_NonNumericError: "字元 '{0}' 對於 CODE39 數據屬性值無效。有效的是: {1}",
			countryError: "轉換國家/地區屬性值代碼時出錯。它應該是一個數值。",
			emptyValueMsg: "資料屬性值為空白。",
			encodingError: "轉換錯誤。有關有效屬性值，請參閱文檔。",
			errorMessageText: "無效值！請參考文檔了解有效的條形碼數據屬性值結構。",
			gS1ExMaxAlphanumNumber: "GS1 DataBar 擴展系列最多可編碼41個文數字元。",
			gS1ExMaxNumericNumber: "GS1 DataBar 擴展系列最多可編碼74個數字字元。",
			gS1Length: "GS1 DataBar Data 屬性值用於 GTIN - 8，12，13，14，其長度應為 7，11，12 或 13。最後一位保留用於校驗和。",
			gS1LimitedFirstChar: "GS1 DataBar 受限條形碼的第一位數應為0或1。在對指標值大於 1 的 GTIN -14 資料進行編碼時，必須使用全向，堆疊，堆疊全向或截斷條形碼類型。",
			i25Length: "Interleaved2of5 條碼的位數應為偶數。如果它們是奇數，則可以在其前面放置 0。",
			intelligentMailLength: "Intelligent Mail 條碼資料屬性值的長度應為 20，25，29 或 31 個字元 - 20 位追踪碼 (2 條碼識別碼，3 條服務類型識別碼，6 位或 9 位郵遞員識別碼和 9 位或 6 位序列號) 和 0，5，9 或 11 個郵遞區號。",
			intelligentMailSecondDigit: "第二位數字應在 0-4 範圍內。",
			invalidAI: "無效的 Application Identifier 元素字串。請確保資料屬性值中的 AI 字串格式正確。",
			invalidCharacter: "字元 '{0}' 對於當前條形碼類型無效。有效的是: {1}",
			invalidDimension: "由於 Stretch，BarsFillMode 和 XDimension 屬性值的組合不正確，無法確定條形碼尺寸。",
			invalidHeight: "此數量的條形碼網格行 ({0}) 不能適合這樣的高度 ({1} 像素)。",
			invalidLength: "條形碼數據屬性值應為 {0} 位。",
			invalidPostalCode: "無效的郵遞區號值 - 模式 2 最多可編碼 9 位數字的郵政編碼 (美國郵政編碼)，而模式 3 最多可編碼 6 個字元的文數代碼。",
			invalidPropertyValue: "{0} 屬性值應在 {1}-{2} 範圍內。",
			invalidVersion: "SizeVersion 屬性值編號無法產生足夠的儲存格，無法以目前的編碼模式和錯誤校正等級對資料進行編碼。",
			invalidWidth: "此數量的條形碼網格列 ({0}) 不能適合此寬度 ({1} 像素)。檢查 XDimension 或/和 WidthToHeightRatio 屬性值。",
			invalidXDimensionValue: "當前條形碼類型的 Xdimension 屬性值應介於 {0} 至 {1} 之間。",
			maxLength: "文字的長度 {0} 超出了當前條形碼類型的最大可編碼範圍。它最多可以編碼 {1} 個字元。",
			notSupportedEncoding: "不支援 {0} {1} 下的對應編碼。",
			pDF417InvalidRowsColumnsCombination: "代碼字 (資料和錯誤校正) 的編碼範圍超過了可以用矩陣 {0}x{1} 編碼的符號。",
			primaryMessageError: "無法從資料屬性值中擷取主要訊息。請參閱文檔了解其結構。",
			serviceClassError: "轉換服務類別時出錯。它應該是一個數值。",
			smallSize: "無法使用已定義的 '拉伸' 設定按照 Size({0}, {1}) 來調整網格。",
			unencodableCharacter: "字元 '{0}' 無法編碼。",
			uPCEFirstDigit: "根據規範，第一個 UPCE 位數應始終為零。",
			warningString: "條形碼警告: ",
			wrongCompactionMode: "無法使用 {0} 模式壓縮資料屬性值。",
			notLoadedEncoding: "未載入 {0} 編碼。"
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale['zh-Hant'].Barcode;
	return $.ig.locale['zh-Hant'].Barcode;
}));// REMOVE_FROM_COMBINED_FILES