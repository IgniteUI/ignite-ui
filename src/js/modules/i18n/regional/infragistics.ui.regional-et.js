/* Estonia +*/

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
	    $.datepicker.regional.et = {
			closeText: "Sulge",
			prevText: "Eelnev",
			nextText: "Järgnev",
			currentText: "Täna",
			monthNames: [ "Jaanuar", "Veebruar", "Märts", "Aprill", "Mai", "Juuni", "Juuli", "August", "September", "Oktoober", "November", "Detsember" ],
			monthNamesShort: [ "Jaan", "Veebr", "Märts", "Apr", "Mai", "Juuni", "Juuli", "Aug", "Sept", "Okt", "Nov", "Dets" ],
			dayNames: [ "Pühapäev", "Esmaspäev", "Teisipäev", "Kolmapäev", "Neljapäev", "Reede", "Laupäev" ],
			dayNamesShort: [ "Pühap", "Esmasp", "Teisip", "Kolmap", "Neljap", "Reede", "Laup" ],
			dayNamesMin: [ "P", "E", "T", "K", "N", "R", "L" ],
			weekHeader: "näd",
			dateFormat: "dd.mm.yy",
			firstDay: 1,
			isRTL: false,
			showMonthAfterYear: false,
			yearSuffix: ""
	    };
    }
    $.ig.regional.et = {
	    monthNames: [ "Jaanuar", "Veebruar", "Märts", "Aprill", "Mai", "Juuni", "Juuli", "August", "September", "Oktoober", "November", "Detsember" ],
	    monthNamesShort: [ "Jaan", "Veebr", "Märts", "Apr", "Mai", "Juuni", "Juuli", "Aug", "Sept", "Okt", "Nov", "Dets" ],
	    dayNames: [ "Pühapäev", "Esmaspäev", "Teisipäev", "Kolmapäev", "Neljapäev", "Reede", "Laupäev" ],
	    dayNamesShort: [ "Pühap", "Esmasp", "Teisip", "Kolmap", "Neljap", "Reede", "Laup" ],
	    datePattern: "d.MM.yyyy",
	    dateLongPattern: "d. MMMM yyyy. a.",
	    dateTimePattern: "d.MM.yyyy HH:mm",
	    timePattern: "HH:mm",
	    timeLongPattern: "HH:mm:ss",
		dateTitleFullPattern: "dd MM yy",
		dateTitleMonthPattern: "MM yy",

	    //
	    numericNegativePattern: "-n$",
	    numericDecimalSeparator: ",",
	    numericGroupSeparator: " ",
	    numericMaxDecimals: 2,
	    currencyPositivePattern: "n $",
	    currencyNegativePattern: "-n $",
	    currencySymbol: "kr",
	    currencyDecimalSeparator: ",",
	    currencyGroupSeparator: " ",
	    percentDecimalSeparator: ",",
	    percentGroupSeparator: " "
    };
    if ($.ig.util && $.ig.util.changeGlobalRegional) {
	    $.ig.util.changeGlobalRegional("et");
    }
}));// REMOVE_FROM_COMBINED_FILES
