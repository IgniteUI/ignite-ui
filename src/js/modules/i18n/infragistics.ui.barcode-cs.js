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
	$.ig.locale.cs = $.ig.locale.cs || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale.cs.Barcode = {
			aILength: "AI by měla mít alespoň 2 číslice.",
			badFormedUCCValue: "Hodnota vlastnosti Data čárového kódu UCC není správně vytvořena. Mělo by to vypadat jako (AI)GTIN.",
			code39_NonNumericError: "Znak '{0}' je pro hodnotu vlastnosti dat CODE39 neplatný. Platné jsou: {1}",
			countryError: "Chyba při převodu kódu hodnoty vlastnosti země. Mělo by to být číselná hodnota.",
			emptyValueMsg: "Hodnota vlastnosti Data je prázdná.",
			encodingError: "Chyba v převodu. Platné hodnoty vlastností najdete v dokumentaci.",
			errorMessageText: "Neplatná hodnota! V dokumentaci najdete platnou strukturu hodnoty vlastnosti Data Data čárového kódu.",
			gS1ExMaxAlphanumNumber: "Rodina GS1 DataBar Expanded může kódovat až 41 alfanumerických znaků.",
			gS1ExMaxNumericNumber: "Rodina GS1 DataBar Expanded může kódovat až 74 číselných znaků.",
			gS1Length: "Hodnota vlastnosti GS1 DataBar Data se používá pro GTIN - 8, 12, 13, 14 a její délka by měla být 7, 11, 12 nebo 13. Poslední číslice je vyhrazena pro kontrolní součet.",
			gS1LimitedFirstChar: "Čárový kód GS1 DataBar Limited by měl mít na první číslici 0 nebo 1. Při kódování dat GTIN-14 s hodnotou indikátoru větší než 1 musí být použit všesměrový, skládaný, skládaný všesměrový nebo zkrácený typ čárového kódu.",
			i25Length: "Čárový kód Interleaved2of5 by měl mít sudý počet číslic. Pokud jde o liché číslo, můžete před něj vložit 0.",
			intelligentMailLength: "Délka hodnoty vlastnosti Data čárového kódu Inteligentní pošta by měla být 20, 25, 29 nebo 31 znaků - 20místný kód stopy (2 pro identifikátor čárového kódu, 3 pro identifikátor typu služby, 6 nebo 9 pro identifikátor poštovní schránky a 9 nebo 6 pro sériové číslo ) a 0, 5, 9 nebo 11 symbolů PSČ.",
			intelligentMailSecondDigit: "Druhá číslice by měla být v rozsahu 0-4.",
			invalidAI: "Neplatné řetězce prvku identifikátoru aplikace. Zajistěte, aby byl řetězec AI v hodnotě vlastnosti Data správně vytvořen.",
			invalidCharacter: "Znak '{0}' je pro aktuální typ čárového kódu neplatný. Platné jsou: {1}",
			invalidDimension: "Rozměr čárového kódu nelze určit kvůli nesprávné kombinaci hodnot vlastností Stretch, BarsFillMode a XDimension.",
			invalidHeight: "Tento počet řádků mřížky čárových kódů ({0}) se nevejde do takové výšky ({1} pixelů).",
			invalidLength: "Hodnota vlastnosti Data čárového kódu by měla mít {0} číslic.",
			invalidPostalCode: "Neplatná hodnota PostalCode - režim 2 kóduje až 9 číslic poštovního směrovacího čísla (americké PSČ), zatímco režim 3 kóduje až 6 znaků alfanumerický kód.",
			invalidPropertyValue: "Hodnota vlastnosti {0} by měla být v rozsahu {1} - {2}.",
			invalidVersion: "Číslo hodnoty SizeVersion negeneruje dostatek buněk pro kódování dat s aktuálním režimem kódování a úrovní opravy chyb.",
			invalidWidth: "Tento počet sloupců mřížky čárových kódů ({0}) se nevejde do takové šířky ({1} pixelů). Zkontrolujte hodnoty vlastnosti XDimension nebo/a WidthToHeightRatio.",
			invalidXDimensionValue: "Hodnota vlastnosti XDimension by pro aktuální typ čárového kódu měla být v rozsahu {0} až {1}.",
			maxLength: "Délka {0} textu překračuje maximální kódovatelnost pro aktuální typ čárového kódu. Mohlo by zakódovat maximálně {1} znaků.",
			notSupportedEncoding: "Kódování odpovídající pod {0} {1} není podporováno.",
			pDF417InvalidRowsColumnsCombination: "Kódová slova (korekce dat a chyb) jsou více než kódovatelná do symbolu s maticí {0} x {1}.",
			primaryMessageError: "Nelze extrahovat primární zprávu z hodnoty vlastnosti Data. Jeho struktura je uvedena v dokumentaci.",
			serviceClassError: "Chyba při převodu třídy služby. Mělo by to být číselná hodnota.",
			smallSize: "Nelze přizpůsobit mřížku ve velikosti ({0}, {1}) s definovaným nastavením roztažení.",
			unencodableCharacter: "Znak '{0}' nelze kódovat.",
			uPCEFirstDigit: "První číslice UPCE musí být podle specifikace vždy nulová.",
			warningString: "Varování čárového kódu: ",
			wrongCompactionMode: "Hodnotu vlastnosti Data nelze zkomprimovat v režimu {0}.",
			notLoadedEncoding: "Kódování {0} se nenačte."
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale.cs.Barcode;
	return $.ig.locale.cs.Barcode;
}));// REMOVE_FROM_COMBINED_FILES