/* Catalan +*/
(function ($) {
	$.ig.regional.ca = {
		monthNames: ['Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny', 'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre'],
		monthNamesShort: ['Gen', 'Feb', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Des'],
		dayNames: ['Diumenge', 'Dilluns', 'Dimarts', 'Dimecres', 'Dijous', 'Divendres', 'Dissabte'],
		dayNamesShort: ['Dug', 'Dln', 'Dmt', 'Dmc', 'Djs', 'Dvn', 'Dsb'],
		datePattern: 'dd/MM/yyyy',
		dateLongPattern: 'dddd, d / MMMM / yyyy',
		dateTimePattern: 'dd/MM/yyyy HH:mm',
		timePattern: 'HH:mm',
		timeLongPattern: 'HH:mm:ss',
		//
		numericNegativePattern: '- n$',
		numericDecimalSeparator: ',',
		numericGroupSeparator: '.',
		numericMaxDecimals: 2,
		currencyPositivePattern: 'n $',
		currencyNegativePattern: '-n $',
		currencySymbol: '€',
		currencyDecimalSeparator: ',',
		currencyGroupSeparator: '.',
		percentPositivePattern: 'n $',
		percentNegativePattern: '-n $',
		percentDecimalSeparator: ',',
		percentGroupSeparator: '.'
	};
	$.ig.setRegionalDefault('ca');
}(jQuery));
