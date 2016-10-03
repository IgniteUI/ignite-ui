/* France +*/
(function ($) {
	$.ig.regional.fr = {
		monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
		monthNamesShort: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
		dayNames: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
		dayNamesShort: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
		datePattern: 'dd/MM/yyyy',
		dateLongPattern: 'dddd d MMMM yyyy',
		dateTimePattern: 'dd/MM/yyyy HH:mm',
		timePattern: 'HH:mm',
		timeLongPattern: 'HH:mm:ss',
		//
		numericNegativePattern: '-n$',
		numericDecimalSeparator: ',',
		numericGroupSeparator: ' ',
		numericMaxDecimals: 2,
		currencyPositivePattern: 'n $',
		currencyNegativePattern: '-n $',
		currencySymbol: '€',
		currencyDecimalSeparator: ',',
		currencyGroupSeparator: ' ',
		percentDecimalSeparator: ',',
		percentGroupSeparator: ' '
	};
	$.ig.setRegionalDefault('fr');
}(jQuery));
