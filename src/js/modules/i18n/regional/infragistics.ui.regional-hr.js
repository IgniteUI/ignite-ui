﻿/* Croatia +*/

(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( [
			"jquery"
		], factory );
	} else {
		factory(jQuery);
	}
}(function ($) {
    $.ig = $.ig || {};
    $.ig.regional = $.ig.regional || {};
	if ($.datepicker && $.datepicker.regional) {
	    $.datepicker.regional.hr = {
			closeText: "Zatvori",
			prevText: "&#x3C;",
			nextText: "&#x3E;",
			currentText: "Danas",
			monthNames: [ "Siječanj", "Veljača", "Ožujak", "Travanj", "Svibanj", "Lipanj", "Srpanj", "Kolovoz", "Rujan", "Listopad", "Studeni", "Prosinac" ],
			monthNamesShort: [ "Sij", "Velj", "Ožu", "Tra", "Svi", "Lip", "Srp", "Kol", "Ruj", "Lis", "Stu", "Pro" ],
			dayNames: [ "Nedjelja", "Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota" ],
			dayNamesShort: [ "Ned", "Pon", "Uto", "Sri", "Čet", "Pet", "Sub" ],
			dayNamesMin: [ "Ne", "Po", "Ut", "Sr", "Če", "Pe", "Su" ],
			weekHeader: "Tje",
			dateFormat: "dd.mm.yy.",
			firstDay: 1,
			isRTL: false,
			showMonthAfterYear: false,
			yearSuffix: ""
		};
    }
    $.ig.regional.hr = {
	    monthNames: [ "Siječanj", "Veljača", "Ožujak", "Travanj", "Svibanj", "Lipanj", "Srpanj", "Kolovoz", "Rujan", "Listopad", "Studeni", "Prosinac" ],
	    monthNamesShort: [ "Sij", "Velj", "Ožu", "Tra", "Svi", "Lip", "Srp", "Kol", "Ruj", "Lis", "Stu", "Pro" ],
	    dayNames: [ "Nedjelja", "Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota" ],
	    dayNamesShort: [ "Ned", "Pon", "Uto", "Sri", "Čet", "Pet", "Sub" ],
	    datePattern: "d.M.yyyy",
	    dateLongPattern: "d. MMMM yyyy",
	    dateTimePattern: "d.M.yyyy HH:mm",
	    timePattern: "HH:mm",
	    timeLongPattern: "HH:mm:ss",
		dateTitleFullPattern: "dd MM yy",
		dateTitleMonthPattern: "MM yy",

	    //
	    numericNegativePattern: "- n$",
	    numericDecimalSeparator: ",",
	    numericGroupSeparator: ".",
	    numericMaxDecimals: 2,
	    currencyPositivePattern: "n $",
	    currencyNegativePattern: "-n $",
	    currencySymbol: "kn",
	    currencyDecimalSeparator: ",",
	    currencyGroupSeparator: ".",
	    percentDecimalSeparator: ",",
	    percentGroupSeparator: "."
    };
    if ($.ig.util && $.ig.util.changeGlobalRegional) {
	    $.ig.util.changeGlobalRegional("hr");
    }
}));// REMOVE_FROM_COMBINED_FILES
