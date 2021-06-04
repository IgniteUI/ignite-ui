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
	$.ig.locale.pl = $.ig.locale.pl || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale.pl.Barcode = {
			aILength: "AI musi zawierać co najmniej 2 cyfry.",
			badFormedUCCValue: "Wartość właściwości Dane kodu kreskowego UCC jest sformułowana nieprawidłowo. Powinna wyglądać, jak (AI)GTIN.",
			code39_NonNumericError: "Znak '{0}' jest nieprawidłowy dla wartości właściwości CODE39 Data. Prawidłowo: {1}",
			countryError: "Błąd podczas konwertowania kodu wartości właściwości kraju. Powinna to być wartość liczbowa.",
			emptyValueMsg: "Wartość właściwości Dane jest pusta.",
			encodingError: "Błąd podczas konwertowania. Prawidłowe wartości właściwości można znaleźć w dokumentacji.",
			errorMessageText: "Nieprawidłowa wartość! Zapoznaj się z dokumentacją dotyczącą prawidłowej struktury wartości właściwości danych kodu kreskowego.",
			gS1ExMaxAlphanumNumber: "Za pomocą rodziny GS1 DataBar Expanded można zakodować do 41 znaków alfanumerycznych.",
			gS1ExMaxNumericNumber: "Za pomocą rodziny GS1 DataBar Expanded można zakodować do 74 znaków liczbowych.",
			gS1Length: "Wartość właściwości GS1 DataBar Data jest używana dla numeru GTIN - 8, 12, 13, 14, a jego długość powinna wynosić 7, 11, 12 lub 13. Ostatni znak jest zarezerwowany na sumę kontrolną.",
			gS1LimitedFirstChar: "Pierwszym znakiem kodu kreskowego GS1 DataBar Limited powinno być 0 lub 1. W przypadku kodowania danych GTIN-14 z wartością wskaźnika większą niż 1 należy użyć kodu kreskowego typu wielokierunkowego, złożonego, złożonego wielokierunkowego lub obciętego.",
			i25Length: "Kod kreskowy Interleaved2of5 powinien mieć parzystą liczbę cyfr. Można umieścić 0 na początku, jeśli liczba cyfr jest nieparzysta.",
			intelligentMailLength: "Długość wartości właściwości Intelligent Mail barcode Data powinna wynosić 20, 25, 29 lub 31 znaków - 20-cyfrowy kod ścieżki (2 dla identyfikatora kodu kreskowego, 3 dla identyfikatora typu usługi, 6 lub 9 dla identyfikatora przesyłki i 9 lub 6 dla numeru seryjnego) oraz 0, 5, 9 lub 11 symboli kodu pocztowego.",
			intelligentMailSecondDigit: "Druga cyfra powinna zawierać się w przedziale 0–4.",
			invalidAI: "Nieprawidłowe ciągi elementów identyfikatora aplikacji. Upewnij się, że ciąg AI w wartości właściwości Data jest prawidłowo sformułowany.",
			invalidCharacter: "Znak '{0}' jest nieprawidłowy dla bieżącego typu kodu kreskowego. Prawidłowo: {1}",
			invalidDimension: "Nie można określić wymiaru kodu kreskowego z powodu nieprawidłowej kombinacji wartości właściwości Stretch, BarsFillMode i XDimension.",
			invalidHeight: "Ta liczba wierszy siatki kodu kreskowego ({0}) nie zmieści się w takiej wysokości ({1} pikseli(-e)).",
			invalidLength: "Wartość właściwości Data kodu kreskowego powinna mieć {0} cyfr.",
			invalidPostalCode: "Nieprawidłowa wartość kodu pocztowego - Mode 2 koduje maksymalnie 9-cyfrowy kod pocztowy (amerykański kod pocztowy), podczas gdy Mode 3 koduje maksymalnie 6 znaków alfanumerycznych.",
			invalidPropertyValue: "Wartość właściwości {0} powinna zawierać się w przedziale od {1} do {2}.",
			invalidVersion: "Numer wartości właściwości SizeVersion nie generuje wystarczającej liczby komórek do zakodowania danych przy użyciu bieżącego trybu kodowania i poziomu korekcji błędów.",
			invalidWidth: "Ta liczba kolumn siatki kodu kreskowego ({0}) nie zmieści się w takiej szerokości ({1} pikseli(-e)). Sprawdź wartości właściwości XDimension i/lub WidthToHeightRatio.",
			invalidXDimensionValue: "W przypadku bieżącego typu kodu kreskowego wartość właściwości XDimension powinna zawierać się w przedziale od {0} do {1}.",
			maxLength: "W przypadku bieżącego typu kodu kreskowego długość {0} tekstu przekracza maksymalny możliwy do zakodowania kod. Można zakodować maksymalnie {1} znaków(-i).",
			notSupportedEncoding: "Kodowanie odpowiadające {0} {1} nie jest obsługiwane.",
			pDF417InvalidRowsColumnsCombination: "Liczba słów kodowych (dane i korekcja błędów) przekracza liczbę, jaką można zakodować w symbolach z tablicą {0} x {1}.",
			primaryMessageError: "Nie można wyodrębnić podstawowej wiadomości z wartości właściwości Data. Zapoznaj się z dokumentacją dotyczącą jej struktury.",
			serviceClassError: "Błąd podczas konwersji klasy usługi. Powinna to być wartość liczbowa.",
			smallSize: "Nie można dopasować siatki podanego rozmiaru ({0}, {1}) ze zdefiniowanymi ustawieniami rozciągnięcia Stretch.",
			unencodableCharacter: "Nie można zakodować znaku '{0}'.",
			uPCEFirstDigit: "Według specyfikacji pierwsza cyfra UPCE zawsze będzie wynosić zero.",
			warningString: "Ostrzeżenie dotyczące kodu kreskowego: ",
			wrongCompactionMode: "Wartość właściwości Data nie może być kompaktowana w trybie {0}.",
			notLoadedEncoding: "Kodowanie {0} nie zostało załadowane."
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale.pl.Barcode;
	return $.ig.locale.pl.Barcode;
}));// REMOVE_FROM_COMBINED_FILES