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
	$.ig.locale.nb = $.ig.locale.nb || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale.nb.Barcode = {
			aILength: "AI bør ha minst 2 sifre.",
			badFormedUCCValue: "Dataegenskapens verdi for UCC-strekkoden er ikke godt utformet. Det skal se ut som (AI)GTIN.",
			code39_NonNumericError: "Tegnet '{0}' er ugyldig for verdien for CODE39-dataegenskapen. De gyldige er: {1}",
			countryError: "Feil under konvertering av verdikode for landseiendom. Det bør være en numerisk verdi.",
			emptyValueMsg: "Verdien for dataegenskapen er tom.",
			encodingError: "Feil i konverteringen. Se dokumentasjonen for de gyldige eiendomsverdiene.",
			errorMessageText: "Ugyldig verdi! Se dokumentasjonen for den gyldige verdistrukturen for strekkodedataegenskapen.",
			gS1ExMaxAlphanumNumber: "GS1 DataBar Expanded-familien kan kode opptil 41 alfanumeriske tegn.",
			gS1ExMaxNumericNumber: "GS1 DataBar Expanded-familien kan kode opp til 74 numeriske tegn.",
			gS1Length: "Egenskapsverdien GS1 DataBar Data brukes for GTIN - 8, 12, 13, 14 og lengden skal være 7, 11, 12 eller 13. Det siste sifferet er reservert for en sjekksum.",
			gS1LimitedFirstChar: "GS1 DataBar Limited strekkode skal ha 0 eller 1 i det første sifferet. Ved koding av GTIN-14-data med en indikatorverdi større enn 1, må det brukes Omnidirectional, Stacked, Stacked Omnidirectional eller Truncated strekkodetype.",
			i25Length: "Interleaved2of5 strekkoden skal ha jevnt antall sifre. Du kan sette 0 foran den hvis de er oddetall.",
			intelligentMailLength: "Lengden på verdien for egenskapen Intelligent Mail-strekkodedata skal være 20, 25, 29 eller 31 tegn - 20 sifre sporkode (2 for strekkodeidentifikator, 3 for tjenestetypeidentifikator, 6 eller 9 for mailer-identifikator og 9 eller 6 for serienummer) og 0, 5, 9 eller 11 postnummer symboler.",
			intelligentMailSecondDigit: "Det andre sifferet skal være i området 0-4.",
			invalidAI: "Ugyldige strenger for applikasjonsidentifikator. Sørg for at AI-strengen i dataegenskapens verdi er godt utformet.",
			invalidCharacter: "Tegnet '{0}' er ugyldig for den gjeldende strekkodetypen. De gyldige er: {1}",
			invalidDimension: "Strekkodedimensjonen kan ikke bestemmes på grunn av en feil kombinasjon av verdiene Stretch, BarsFillMode og XDimension.",
			invalidHeight: "Dette antallet strekkodelinjer ({0}) kan ikke passe i en slik høyde ({1} piksel(er)).",
			invalidLength: "Verdien for strekkodedata-egenskapen skal ha {0} siffer.",
			invalidPostalCode: "Ugyldig postnummerverdi- modus 2 koder opptil 9 siffer postnummer (amerikansk postnummer) mens modus 3 koder for opptil 6 tegn alfanumerisk kode.",
			invalidPropertyValue: "Verdien på {0} eiendommen bør være i området {1}-{2}.",
			invalidVersion: "SizeVersion-verdien for verdipapirer genererer ikke nok celler til å kode dataene med gjeldende kodemodus og feilkorrigeringsnivå.",
			invalidWidth: "Dette antallet strekkodelinjer ({0}) kan ikke passe i en slik bredde ({1} piksel(er)). Kontroller egenskapene XDimension eller/og WidthToHeightRatio.",
			invalidXDimensionValue: "Verdien for XDimension-egenskapen bør være i området {0} til {1} for den gjeldende strekkodetypen.",
			maxLength: "Lengden {0} på teksten overskrider maksimal kodbar for gjeldende type strekkode. Den kan kode maksimalt {1} tegn.",
			notSupportedEncoding: "Kodingen som tilsvarer under {0} {1} støttes ikke.",
			pDF417InvalidRowsColumnsCombination: "Kodeordene (data- og feilkorrigering) er mer enn det som kan kodes i symbol med en matrise {0} x {1}.",
			primaryMessageError: "Kan ikke trekke ut hovedmeldingen fra dataegenskapens verdi. Se dokumentasjonen for strukturen.",
			serviceClassError: "Feil ved konvertering av tjenesteklasse. Det bør være en numerisk verdi.",
			smallSize: "Får ikke plass i rutenettet i størrelse ({0}, {1}) med de definerte strekkinnstillingene.",
			unencodableCharacter: "Tegnet {0} kan ikke kodes.",
			uPCEFirstDigit: "Det første UPCE-sifferet skal alltid være null etter spesifikasjon.",
			warningString: "Strekkode advarsel: ",
			wrongCompactionMode: "Verdien for dataegenskapen kan ikke komprimeres med {0}-modus.",
			notLoadedEncoding: "Kodingen {0} er ikke lastet inn."
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale.nb.Barcode;
	return $.ig.locale.nb.Barcode;
}));// REMOVE_FROM_COMBINED_FILES