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
	///class describing xam grid barcode object.
	///</summary>
	public abstract partial class XamGridBarcodeModel
		: XamBarcodeModel
	{
#region Public Properties
		///<summary>
		///Gets or sets a value which specifies how the grid fills within the barcode control dimensions.
		///</summary>
		///<value>The bars fill mode.</value>
		public BarsFillMode? BarsFillMode
		{
			get
			{
				return GetStringEnum<BarsFillMode>("barsFillMode");
			}
			set
			{
				this.SetCamelizedStringEnum("barsFillMode", value);
			}
		}

		///<summary>
		///Gets or sets the width (XDimension) to height (YDimension) ratio. It accepts only positive values. This property does not apply for the QR barcode.
		///</summary>
		///<value>The width to height ratio.</value>
		public Double? WidthToHeightRatio
		{
			get
			{
				return GetDouble("widthToHeightRatio");
			}
			set
			{
				SetDouble("widthToHeightRatio", value);
			}
		}

		///<summary>
		///Gets or sets the X-dimension (narrow element width) for a symbol in mm. It accepts values from 0.01 to 100.
		///</summary>
		///<value>The X dimension.</value>
		public Double? XDimension
		{
			get
			{
				return GetDouble("xDimension");
			}
			set
			{
				SetDouble("xDimension", value);
			}
		}

#endregion
	}
}
