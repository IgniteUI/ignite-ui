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
	$.ig.locale.ro = $.ig.locale.ro || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale.ro.Barcode = {
			aILength: "AI ar trebui să aibă cel puțin 2 cifre.",
			badFormedUCCValue: "Valoarea proprietății Date a codului de bare UCC nu este bine formată. Ar trebui să arate ca (AI) GTIN.",
			code39_NonNumericError: "Caracterul '{0}' este nevalid pentru valoarea proprietății CODE39 Data. Cele valide sunt: {1}",
			countryError: "Eroare la conversia codului valorii proprietății țării. Ar trebui să fie o valoare numerică.",
			emptyValueMsg: "Valoarea proprietății Data este goală.",
			encodingError: "Eroare la conversie. Consultați documentația pentru valorile proprietății valide.",
			errorMessageText: "Valoare invalida! Consultați documentația pentru structura valabilă a proprietății datelor codului de bare valid.",
			gS1ExMaxAlphanumNumber: "Familia GS1 DataBar Expanded poate codifica până la 41 de caractere alfanumerice.",
			gS1ExMaxNumericNumber: "Familia GS1 DataBar Expanded poate codifica până la 74 de caractere numerice.",
			gS1Length: "Valoarea proprietății GS1 DataBar Data este utilizată pentru GTIN - 8, 12, 13, 14 și lungimea acesteia ar trebui să fie de 7, 11, 12 sau 13. Ultima cifră este rezervată pentru o sumă de verificare.",
			gS1LimitedFirstChar: "Codul de bare GS1 DataBar Limited trebuie să aibă 0 sau 1 în prima cifră. La codificarea datelor GTIN-14 cu o valoare a indicatorului mai mare de 1, trebuie utilizat tipul de cod de bare omnidirecțional, stivuit, stivuit omnidirecțional sau trunchiat.",
			i25Length: "Codul de bare Interleaved2of5 ar trebui să aibă un număr par de cifre. Puteți pune 0 în partea din față a acestuia dacă este un număr impar.",
			intelligentMailLength: "Lungimea valorii proprietății datelor codului de bare Intelligent Mail trebuie să fie de 20, 25, 29 sau 31 de caractere - cod de urmărire de 20 de cifre (2 pentru identificatorul codului de bare, 3 pentru identificatorul tipului de serviciu, 6 sau 9 pentru identificatorul de poștă și 9 sau 6 pentru numărul de serie ) și 0, 5, 9 sau 11 simboluri de cod poștal.",
			intelligentMailSecondDigit: "A doua cifră ar trebui să fie în intervalul 0-4.",
			invalidAI: "Șiruri de elemente de identificare a aplicației nevalide. Vă rugăm să vă asigurați că șirul AI din valoarea proprietății Data este bine format.",
			invalidCharacter: "Caracterul '{0}' este nevalid pentru tipul curent de cod de bare. Cele valide sunt: {1}",
			invalidDimension: "Dimensiunea codului de bare nu poate fi determinată din cauza unei combinații incorecte de valori ale proprietăților Stretch, BarsFillMode și XDimension.",
			invalidHeight: "Acest număr de rânduri ale grilei de coduri de bare ({0}) nu se pot încadra într-o astfel de înălțime ({1} pixeli).",
			invalidLength: "Valoarea proprietății Datelor codului de bare trebuie să aibă {0} cifre.",
			invalidPostalCode: "Valoare Cod poștal nevalid - Modul 2 codifică până la 9 cifre cod poștal (cod poștal SUA) în timp ce Modul 3 codifică până la 6 caractere cod alfanumeric.",
			invalidPropertyValue: "Valoarea proprietății {0} trebuie să fie în intervalul {1} - {2}.",
			invalidVersion: "Numărul valorii proprie SizeVersion nu generează suficiente celule pentru a codifica datele cu modul de codare curent și nivelul de corectare a erorilor.",
			invalidWidth: "Acest număr de coloane ale grilei de coduri de bare ({0}) nu se pot încadra într-o astfel de lățime ({1} pixeli). Verificați valorile proprietății XDimension sau/și WidthToHeightRatio.",
			invalidXDimensionValue: "Valoarea proprietății XDimension trebuie să fie cuprinsă între {0} și {1} pentru tipul curent de cod de bare.",
			maxLength: "Lungimea {0} a textului depășește codarea maximă pentru tipul curent de cod de bare. Poate codifica maximum {1} caractere.",
			notSupportedEncoding: "Codificarea corespunzătoare sub {0} {1} nu este acceptată.",
			pDF417InvalidRowsColumnsCombination: "Cuvintele de cod (corectarea datelor și erorilor) sunt mai mult decât pot fi codate în simbol cu o matrice {0} x {1}.",
			primaryMessageError: "Nu se poate extrage mesajul principal din valoarea proprietății Date. Consultați documentația pentru structura sa.",
			serviceClassError: "Eroare la convertirea clasei de servicii. Ar trebui să fie o valoare numerică.",
			smallSize: "Nu se poate încadra grila în Dimensiune ({0}, {1}) cu setările de întindere definite.",
			unencodableCharacter: "Caracterul '{0}' nu poate fi codat.",
			uPCEFirstDigit: "Prima cifră UPCE trebuie să fie întotdeauna zero conform specificațiilor.",
			warningString: "Avertisment cod de bare: ",
			wrongCompactionMode: "Valoarea proprietății Date nu poate fi compactată cu modul {0}.",
			notLoadedEncoding: "Codificarea {0} nu este încărcată."
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale.ro.Barcode;
	return $.ig.locale.ro.Barcode;
}));// REMOVE_FROM_COMBINED_FILES