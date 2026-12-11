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
	///class describing q r code barcode object.
	///</summary>
	public partial class QRCodeBarcodeModel
		: XamGridBarcodeModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the error correction level of the QR Code symbol.
		///</summary>
		///<value>The error correction level.</value>
		public QRCodeErrorCorrectionLevel? ErrorCorrectionLevel
		{
			get
			{
				return GetStringEnum<QRCodeErrorCorrectionLevel>("errorCorrectionLevel");
			}
			set
			{
				this.SetCamelizedStringEnum("errorCorrectionLevel", value);
			}
		}

		///<summary>
		///Gets or sets the size version of the QR Code symbol.
		///</summary>
		///<value>The size version.</value>
		public SizeVersion? SizeVersion
		{
			get
			{
				return GetStringEnum<SizeVersion>("sizeVersion");
			}
			set
			{
				this.SetCamelizedStringEnum("sizeVersion", value);
			}
		}

		///<summary>
		///Gets or sets the encoding mode for compaction of the QR Code symbol data. The default value is undefined if the Shift_JIS encoding is loaded. Otherwise the default value is byte.
		///</summary>
		///<value>The encoding mode.</value>
		public EncodingMode? EncodingMode
		{
			get
			{
				return GetStringEnum<EncodingMode>("encodingMode");
			}
			set
			{
				this.SetCamelizedStringEnum("encodingMode", value);
			}
		}

		///<summary>
		///Each Extended Channel Interpretation (ECI) is designated by a six-digit assignment number: 000000 - 999999. 
		///The default value depends on the loaded encodings. The default is ECI 000003 (representing ISO/IEC 8859-1) if the ISO/IEC 8859-1 character set is loaded. Otherwise the default value is 000026 (representing UTF-8).
		///</summary>
		///<value>The eci number.</value>
		public Int32? EciNumber
		{
			get
			{
				return GetInt("eciNumber");
			}
			set
			{
				SetInt("eciNumber", value);
			}
		}

		///<summary>
		///Gets or sets a value indicating whether to show the ECI header.
		///</summary>
		public HeaderDisplayMode? EciHeaderDisplayMode
		{
			get
			{
				return GetStringEnum<HeaderDisplayMode>("eciHeaderDisplayMode");
			}
			set
			{
				this.SetCamelizedStringEnum("eciHeaderDisplayMode", value);
			}
		}

		///<summary>
		///Gets or sets the FNC1 mode indicator which identifies symbols encoding messages formatted according to specific predefined industry or application specifications.
		///</summary>
		///<value>The FNC1 mode.</value>
		public Fnc1Mode? Fnc1Mode
		{
			get
			{
				return GetStringEnum<Fnc1Mode>("fnc1Mode");
			}
			set
			{
				this.SetCamelizedStringEnum("fnc1Mode", value);
			}
		}

		///<summary>
		///Gets or sets the Application Indicator assigned to identify the specification concerned by AIM International.
		///The value is respected only when the Fnc1Mode is set to Industry. Its value may take the form of any single Latin alphabetic character from the set {a - z, A - Z} or a two-digit number.
		///</summary>
		///<value>The application indicator.</value>
		public string ApplicationIndicator
		{
			get
			{
				return GetString("applicationIndicator");
			}
			set
			{
				SetString("applicationIndicator", value);
			}
		}

#endregion
	}
}
