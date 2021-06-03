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
	$.ig.locale.da = $.ig.locale.da || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale.da.Barcode = {
			aILength: "AI skal have mindst 2 cifre.",
			badFormedUCCValue: "Dataegenskabsværdien af UCC-stregkoden er ikke velformuleret. Det skal se ud som (AI) GTIN.",
			code39_NonNumericError: "Tegnet '{0}' er ugyldigt for CODE39-dataegenskabsværdi. De gyldige er: {1}",
			countryError: "Fejl ved konvertering af landeegenskabens værdikode. Det skal være en numerisk værdi.",
			emptyValueMsg: "Dataegenskabsværdien er tom.",
			encodingError: "Fejl ved konvertering. Se dokumentationen for de gyldige egenskabsværdier.",
			errorMessageText: "Ugyldig værdi! Se dokumentationen til den gyldige stregkode Data egenskabsværdistruktur.",
			gS1ExMaxAlphanumNumber: "GS1 DataBar Expanded Family kan kode op til 41 alfanumeriske tegn.",
			gS1ExMaxNumericNumber: "GS1 DataBar Expanded Family kan kode op til 74 alfanumeriske tegn.",
			gS1Length: "GS1 DataBar Data egenskabsværdien bruges til GTIN - 8, 12, 13, 14 og dens længde skal være 7, 11, 12 eller 13. Det sidste ciffer er reserveret til en kontrolsum.",
			gS1LimitedFirstChar: "GS1 DataBar Limited stregkode skal have 0 eller 1 i det første ciffer. Ved kodning af GTIN-14-data med en indikatorværdi større end 1, skal der bruges omnidirectional, stacked, stacked omnidirectional eller trunkeret stregkodetype.",
			i25Length: "Stregkoden Interleaved2of5 skal have lige antal cifre. Du kan sætte 0 foran den, hvis der er ulige antal.",
			intelligentMailLength: "Længden af Intelligent Mail-stregkodedata egenskabsværdien skal være 20, 25, 29 eller 31 tegn - 20 cifre sporkode (2 for stregkode-id, 3 for tjenestetype-id, 6 eller 9 for mail-id og 9 eller 6 for serienummer ) og 0, 5, 9 eller 11 postnummer symboler.",
			intelligentMailSecondDigit: "Det andet ciffer skal være i intervallet 0-4.",
			invalidAI: "Ugyldige Applikationsidentifikato-elementstrenge. Sørg for, at AI-strengen i dataegenskabsværdien er velformet.",
			invalidCharacter: "Tegnet '{0}' er ugyldigt for den aktuelle stregkodetype. De gyldige er: {1}",
			invalidDimension: "Stregkodedimensionen kan ikke bestemmes på grund af en forkert kombination af egenskabsværdier for Stretch, BarsFillMode og XDimension.",
			invalidHeight: "Dette antal stregkodegitterrækker ({0}) kan ikke passe i en sådan højde ({1} pixel (er)).",
			invalidLength: "Stregkodedataegenskabsværdien skal have {0} cifre.",
			invalidPostalCode: "Ugyldig PostNummer-værdi - Indstilling 2 koder postnumre med op til 9 cifre (postnumre i USA), mens Tilstand 3 koder op til 6 tegn alfanumerisk kode.",
			invalidPropertyValue: "Egenskabsværdien {0} skal være i intervallet {1}-{2}.",
			invalidVersion: "SizeVersion-egenskabsværdinummeret genererer ikke nok celler til at kode dataene med den aktuelle kodningstilstand og fejlkorrektionsniveau.",
			invalidWidth: "Dette antal stregkodegitterkolonner ({0}) kan ikke passe i en sådan bredde ({1} pixel (er)). Tjek egenskabsværdierne for XDimension eller/og WidthToHeightRatio.",
			invalidXDimensionValue: "XDimension-egenskabsværdien skal være i intervallet fra {0} til {1} for den aktuelle stregkodetype.",
			maxLength: "Længden {0} af teksten overstiger, hvad der maksimalt kan kodes for den aktuelle type stregkode. Det kan maksimalt kode {1} tegn.",
			notSupportedEncoding: "Kodningen, der svarer til under {0} {1}, understøttes ikke.",
			pDF417InvalidRowsColumnsCombination: "Kodeordene (data- og fejlkorrektion) er mere, end der kan kodes i symbol med en matrix {0} x {1}.",
			primaryMessageError: "Kan ikke udtrække den primære meddelelse fra dataegenskabsværdien. Se dokumentationen for dens struktur.",
			serviceClassError: "Fejl ved konvertering af serviceklasse. Det skal være en numerisk værdi.",
			smallSize: "Gitteret kan ikke tilpasses i Størrelse ({0}, {1}) med de definerede strækindstillinger.",
			unencodableCharacter: "Tegnet '{0}' kan ikke kodes.",
			uPCEFirstDigit: "Det første UPCE-ciffer skal altid være nul efter specifikation.",
			warningString: "Stregkodeadvarsel: ",
			wrongCompactionMode: "Dataegenskabsværdien kan ikke komprimeres med {0} -tilstand.",
			notLoadedEncoding: "{0} -kodningen er ikke indlæst."
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale.da.Barcode;
	return $.ig.locale.da.Barcode;
}));// REMOVE_FROM_COMBINED_FILES