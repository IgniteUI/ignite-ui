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
	$.ig.locale.sv = $.ig.locale.sv || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale.sv.Barcode = {
			aILength: "AI ska ha minst två siffror.",
			badFormedUCCValue: "Dataegenskapsvärdet för UCC-streckkoden är inte välformerat. Det bör se ut som (AI) GTIN.",
			code39_NonNumericError: "Tecknet '{0}' är ogiltigt för CODE39-dataegenskapsvärde. De giltiga är: {1}",
			countryError: "Fel vid konvertering av värdekod för landegenskap. Det bör vara ett numeriskt värde.",
			emptyValueMsg: "Dataegenskapens värde är tomt.",
			encodingError: "Fel vid konvertering. Se dokumentationen för giltiga egenskapsvärden.",
			errorMessageText: "Ogiltigt värde! Se dokumentationen för den giltiga strukturen för streckkodsegenskapsvärde.",
			gS1ExMaxAlphanumNumber: "GS1 DataBar Expanded-familjen kan koda upp till 41 alfanumeriska tecken.",
			gS1ExMaxNumericNumber: "GS1 DataBar Expanded-familjen kan koda upp till 74 numeriska tecken.",
			gS1Length: "Egenskapsvärdet GS1 DataBar Data används för GTIN - 8, 12, 13, 14 och dess längd ska vara 7, 11, 12 eller 13. Den sista siffran är reserverad för en kontrollsumma.",
			gS1LimitedFirstChar: "GS1 DataBar Limited-streckkoden bör ha 0 eller 1 i den första siffran. Vid kodning av GTIN-14-data med ett indikatorvärde som är större än 1, måste omniriktad, staplad, staplad omniriktad eller trunkerad streckkodstyp användas.",
			i25Length: "Streckkoden Interleaved2of5 ska ha ett jämnt antal siffror. Du kan sätta 0 framför den om de är udda.",
			intelligentMailLength: "Längden på värdet för intelligent poststreckkodsegenskap ska vara 20, 25, 29 eller 31 tecken - 20 siffror spårkod (2 för streckkodsidentifierare, 3 för tjänsttypidentifierare, 6 eller 9 för utskickningsidentifierare och 9 eller 6 för serienummer ) och 0, 5, 9 eller 11 postnummer symboler.",
			intelligentMailSecondDigit: "Den andra siffran ska ligga i intervallet 0-4.",
			invalidAI: "Ogiltiga applikationsidentifieringselementsträngar. Se till att AI-strängen i dataegenskapsvärdet är välformerad.",
			invalidCharacter: "Tecknet '{0}' är ogiltigt för den aktuella streckkodstypen. De giltiga är: {1}",
			invalidDimension: "Streckkodsdimensionen kan inte bestämmas på grund av en felaktig kombination av egenskaperna Stretch, BarsFillMode och XDimension.",
			invalidHeight: "Detta antal streckkodsnätrader ({0}) kan inte passa i en sådan höjd ({1} pixlar).",
			invalidLength: "Värde för streckkodsegenskaper ska ha {0} siffror.",
			invalidPostalCode: "Ogiltigt PostalCode-värde - Mode 2 kodar upp till 9 siffror postnummer (USA-postnummer) medan Mode 3 kodar upp till 6 tecken alfanumerisk kod.",
			invalidPropertyValue: "Egenskapsvärdet {0} ska ligga i intervallet {1} - {2}.",
			invalidVersion: "Storleken på SizeVersion-värdet genererar inte tillräckligt med celler för att koda data med det aktuella kodningsläget och felkorrigeringsnivån.",
			invalidWidth: "Detta antal streckkodsnätkolumner ({0}) kan inte passa i en sådan bredd ({1} pixel/pixlar). Kontrollera XDimension eller/och egenskapens värden WidthToHeightRatio.",
			invalidXDimensionValue: "XDimension-egenskapens värde bör ligga i intervallet {0} till {1} för den aktuella streckkodstypen.",
			maxLength: "Längden {0} på texten överstiger den maximala kodbara för den aktuella typen av streckkod. Det kan koda max {1} tecken.",
			notSupportedEncoding: "Kodningen som motsvarar under {0} {1} stöds inte.",
			pDF417InvalidRowsColumnsCombination: "Kodorden (data- och felkorrigering) är mer än vad som kan kodas i symbol med en matris {0} x {1}.",
			primaryMessageError: "Det går inte att extrahera det primära meddelandet från dataegenskapsvärdet. Se dokumentationen för dess struktur.",
			serviceClassError: "Fel vid konvertering av serviceklass. Det ska vara ett numeriskt värde.",
			smallSize: "Kan inte passa rutnätet i storlek ({0}, {1}) med de definierade sträckinställningarna.",
			unencodableCharacter: "Tecknet '{0}' kan inte kodas.",
			uPCEFirstDigit: "Den första UPCE-siffran ska alltid vara noll enligt specifikation.",
			warningString: "Streckkodsvarning: ",
			wrongCompactionMode: "Dataegenskapsvärdet kan inte komprimeras med {0} -läget.",
			notLoadedEncoding: "{0} -kodningen har inte laddats."
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale.sv.Barcode;
	return $.ig.locale.sv.Barcode;
}));// REMOVE_FROM_COMBINED_FILES