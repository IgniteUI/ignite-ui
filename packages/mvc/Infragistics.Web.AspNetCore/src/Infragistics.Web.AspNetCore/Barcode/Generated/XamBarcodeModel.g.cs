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
	///class describing xam barcode object.
	///</summary>
	public abstract partial class XamBarcodeModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public Double? PixelScalingRatio
		{
			get
			{
				return GetDouble("pixelScalingRatio");
			}
			set
			{
				SetDouble("pixelScalingRatio", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use to fill the backing of the barcode.
		///</summary>
		public string BackingBrush
		{
			get
			{
				return GetJSLiteral("backingBrush");
			}
			set
			{
				SetBrush("backingBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the outline of the backing.
		///</summary>
		public string BackingOutline
		{
			get
			{
				return GetJSLiteral("backingOutline");
			}
			set
			{
				SetBrush("backingOutline", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness of the backing outline.
		///</summary>
		public Double? BackingStrokeThickness
		{
			get
			{
				return GetDouble("backingStrokeThickness");
			}
			set
			{
				SetDouble("backingStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use to fill the background of the bars.
		///</summary>
		public string BarBrush
		{
			get
			{
				return GetJSLiteral("barBrush");
			}
			set
			{
				SetBrush("barBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the label font.
		///</summary>
		public string FontBrush
		{
			get
			{
				return GetJSLiteral("fontBrush");
			}
			set
			{
				SetBrush("fontBrush", value);
			}
		}

		///<summary>
		///Gets or sets the font of the text displayed by the control.
		///</summary>
		public string Font
		{
			get
			{
				return GetString("font");
			}
			set
			{
				SetString("font", value);
			}
		}

		///<summary>
		///Gets or sets the data value.
		///</summary>
		///<value>The data value.</value>
		public string Data
		{
			get
			{
				return GetString("data");
			}
			set
			{
				SetString("data", value);
			}
		}

		///<summary>
		///Gets or sets the message text displayed when some error occurs.
		///</summary>
		///<value>The error message text.</value>
		public string ErrorMessageText
		{
			get
			{
				return GetString("errorMessageText");
			}
			set
			{
				SetString("errorMessageText", value);
			}
		}

		///<summary>
		///Gets or sets the stretch.
		///</summary>
		///<value>The stretch.</value>
		public Stretch? Stretch
		{
			get
			{
				return GetStringEnum<Stretch>("stretch");
			}
			set
			{
				this.SetCamelizedStringEnum("stretch", value);
			}
		}

#endregion
	}
}
