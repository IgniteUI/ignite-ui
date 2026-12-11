using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
#if DNX
using Microsoft.AspNetCore.Mvc;
#else
using System.Web.Mvc;
#endif
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around QRCodeBarcodeModel class
	///</summary>
	public partial class QRCodeBarcode<T>
		: XamGridBarcode<T, QRCodeBarcodeModel, QRCodeBarcode<T>>
		where T : class
	{
		///<summary>
		///Sets the error correction level of the QR Code symbol.
		///</summary>
		///<value>The error correction level.</value>
		public QRCodeBarcode<T> ErrorCorrectionLevel(QRCodeErrorCorrectionLevel errorCorrectionLevel)
		{
			this.Model.ErrorCorrectionLevel = errorCorrectionLevel;
			return (QRCodeBarcode<T>)this;
		}
		///<summary>
		///Sets the size version of the QR Code symbol.
		///</summary>
		///<value>The size version.</value>
		public QRCodeBarcode<T> SizeVersion(SizeVersion sizeVersion)
		{
			this.Model.SizeVersion = sizeVersion;
			return (QRCodeBarcode<T>)this;
		}
		///<summary>
		///Sets the encoding mode for compaction of the QR Code symbol data. The default value is undefined if the Shift_JIS encoding is loaded. Otherwise the default value is byte.
		///</summary>
		///<value>The encoding mode.</value>
		public QRCodeBarcode<T> EncodingMode(EncodingMode encodingMode)
		{
			this.Model.EncodingMode = encodingMode;
			return (QRCodeBarcode<T>)this;
		}
		///<summary>
		///Each Extended Channel Interpretation (ECI) is designated by a six-digit assignment number: 000000 - 999999. 
		///The default value depends on the loaded encodings. The default is ECI 000003 (representing ISO/IEC 8859-1) if the ISO/IEC 8859-1 character set is loaded. Otherwise the default value is 000026 (representing UTF-8).
		///</summary>
		///<value>The eci number.</value>
		public QRCodeBarcode<T> EciNumber(Int32 eciNumber)
		{
			this.Model.EciNumber = eciNumber;
			return (QRCodeBarcode<T>)this;
		}
		///<summary>
		///Sets a value indicating whether to show the ECI header.
		///</summary>
		public QRCodeBarcode<T> EciHeaderDisplayMode(HeaderDisplayMode eciHeaderDisplayMode)
		{
			this.Model.EciHeaderDisplayMode = eciHeaderDisplayMode;
			return (QRCodeBarcode<T>)this;
		}
		///<summary>
		///Sets the FNC1 mode indicator which identifies symbols encoding messages formatted according to specific predefined industry or application specifications.
		///</summary>
		///<value>The FNC1 mode.</value>
		public QRCodeBarcode<T> Fnc1Mode(Fnc1Mode fnc1Mode)
		{
			this.Model.Fnc1Mode = fnc1Mode;
			return (QRCodeBarcode<T>)this;
		}
		///<summary>
		///Sets the Application Indicator assigned to identify the specification concerned by AIM International.
		///The value is respected only when the Fnc1Mode is set to Industry. Its value may take the form of any single Latin alphabetic character from the set {a - z, A - Z} or a two-digit number.
		///</summary>
		///<value>The application indicator.</value>
		public QRCodeBarcode<T> ApplicationIndicator(string applicationIndicator)
		{
			this.Model.ApplicationIndicator = applicationIndicator;
			return (QRCodeBarcode<T>)this;
		}
	}
}
