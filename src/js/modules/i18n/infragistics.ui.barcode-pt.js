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
	$.ig.locale.pt = $.ig.locale.pt || {};
	
	$.ig.Barcode = $.ig.Barcode || {}
	$.ig.locale.pt.Barcode = {
			aILength: "A IA deve ter pelo menos 2 dígitos.",
			badFormedUCCValue: "O valor da propriedade dados do código de barras UCC não está bem formado. Deve assemelhar-se a (AI)GTIN.",
			code39_NonNumericError: "O carácter '{0}' é inválido para o valor da propriedade de dados CODE39. Os válidos são: {1}",
			countryError: "Erro ao converter o código de valor da propriedade do país. Deve ser um valor numérico.",
			emptyValueMsg: "O valor da propriedade de dados está vazio.",
			encodingError: "Erro na conversão. Consulte a documentação para obter os valores de propriedade válidos.",
			errorMessageText: "Valor inválido! Consulte a documentação para obter a estrutura válida do valor da propriedade de dados do código de barras.",
			gS1ExMaxAlphanumNumber: "A família GS1 DataBar Expanded pode codificar até 41 caracteres alfanuméricos.",
			gS1ExMaxNumericNumber: "A família GS1 DataBar Expanded pode codificar até 74 caracteres numéricos.",
			gS1Length: "O valor da propriedade de dados da GS1 DataBar é utilizado para GTIN - 8, 12, 13, 14 e o seu comprimento deve ser 7, 11, 12 ou 13. O último dígito é reservado para uma soma de verificação.",
			gS1LimitedFirstChar: "O código de barras GS1 DataBar Limited deve ter 0 ou 1 no primeiro dígito. Ao codificar dados GTIN-14 com um valor Indicador superior a 1, deve ser utilizado o tipo de código de barras Omnidirecional, Empilhado, Empilhado Omnidirecional ou Truncado.",
			i25Length: "O código de barras Interleaved2of5 deve ter um número par de dígitos. Pode colocar 0 na frente, se o número for ímpar.",
			intelligentMailLength: "O comprimento do valor da propriedade de dados do código de barras do Intelligent Mail deve ser 20, 25, 29 ou 31 caracteres - código de controlo de 20 dígitos (2 para identificador de código de barras, 3 para identificador de tipo de serviço, 6 ou 9 para identificador de mailer e 9 ou 6 para número de série) e 0, 5, 9 ou 11 símbolos de código postal.",
			intelligentMailSecondDigit: "O segundo dígito deve estar no intervalo de 0 a 4.",
			invalidAI: "Cadeias de elementos de identificação de aplicação inválidas. Verifique se a cadeia de IA no valor da propriedade de dados está bem formada.",
			invalidCharacter: "O carácter '{0}' é inválido para o tipo de código de barras atual. Os válidos são: {1}",
			invalidDimension: "A dimensão do código de barras não pode ser determinada devido a uma combinação incorreta dos valores das propriedades Stretch, ModoDePreenchimentoDeBarras e XDimension.",
			invalidHeight: "Este número de linhas da grelha do código de barras ({0}) não cabe nessa altura ({1} pixel(s)).",
			invalidLength: "O valor da propriedade de dados do código de barras deve ter {0} dígito(s).",
			invalidPostalCode: "Valor de CódigoPostal inválido - o Modo 2 codifica até 9 dígitos de código postal (código postal dos EUA) enquanto o Modo 3 codifica até 6 caracteres de código alfanumérico.",
			invalidPropertyValue: "O valor da propriedade {0} deve estar no intervalo de {1} a {2}.",
			invalidVersion: "O número do valor da propriedade VersãoDeTamanho não gera células suficientes para codificar os dados com o modo de codificação atual e o nível de correção de erros.",
			invalidWidth: "Este número de colunas da grelha do código de barras ({0}) não cabe nessa largura ({1} pixel(s)). Verifique os valores de propriedade XDimension e/ou ProporçãoLarguraAltura.",
			invalidXDimensionValue: "O valor da propriedade XDimension deve estar no intervalo de {0} a {1} para o tipo de código de barras atual.",
			maxLength: "O comprimento {0} do texto excede o máximo codificável para o tipo atual de código de barras. Pode codificar no máximo {1} caracteres.",
			notSupportedEncoding: "A codificação correspondente em {0} {1} não é suportada.",
			pDF417InvalidRowsColumnsCombination: "As palavras de código (correção de dados e erros) são mais do que as que podem ser codificadas no símbolo com uma matriz {0} x {1}.",
			primaryMessageError: "Não é possível extrair a mensagem principal do valor da propriedade de dados. Consulte a documentação para a sua estrutura.",
			serviceClassError: "Erro ao converter a classe de serviço. Deve ser um valor numérico.",
			smallSize: "Não é possível ajustar a grelha em Tamanho ({0}, {1}) com as definições de Alongamento definidas.",
			unencodableCharacter: "O carácter '{0}' não pode ser codificado.",
			uPCEFirstDigit: "O primeiro dígito UPCE deve ser sempre zero por especificação.",
			warningString: "Aviso de código de barras: ",
			wrongCompactionMode: "O valor da propriedade de dados não pode ser compactado com o modo {0}.",
			notLoadedEncoding: "A codificação {0} não está carregada."
	};

	$.ig.Barcode.locale = $.ig.Barcode.locale || $.ig.locale.pt.Barcode;
	return $.ig.locale.pt.Barcode;
}));// REMOVE_FROM_COMBINED_FILES