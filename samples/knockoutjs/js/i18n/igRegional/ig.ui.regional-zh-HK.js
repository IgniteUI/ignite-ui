/* China (Hong Kong SAR, PRC) +*/
(function ($) {
	$.ui.regional['zh-HK'] = {
		datePattern: 'd/M/yyyy',
		dateLongPattern: 'dddd, d MMMM, yyyy',
		dateTimePattern: 'd/M/yyyy H:mm',
		timePattern: 'H:mm',
		timeLongPattern: 'H:mm:ss',
		//
		numericMaxDecimals: 2,
		currencySymbol: 'HK$'
	};
	$.ig.setRegionalDefault('zh-HK');
}(jQuery));
