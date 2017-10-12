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
	///wrapper around XamGridBarcodeModel class
	///</summary>
	public abstract partial class XamGridBarcode<T, M, A>
		: XamBarcode<T, M, A>
		where T : class
		where M : XamGridBarcodeModel, new()
		where A : XamGridBarcode<T, M, A>
	{
		///<summary>
		///Sets a value which specifies how the grid fills within the barcode control dimensions.
		///</summary>
		///<value>The bars fill mode.</value>
		public A BarsFillMode(BarsFillMode barsFillMode)
		{
			this.Model.BarsFillMode = barsFillMode;
			return (A)this;
		}
		///<summary>
		///Sets the width (XDimension) to height (YDimension) ratio. It accepts only positive values. This property does not apply for the QR barcode.
		///</summary>
		///<value>The width to height ratio.</value>
		public A WidthToHeightRatio(Double widthToHeightRatio)
		{
			this.Model.WidthToHeightRatio = widthToHeightRatio;
			return (A)this;
		}
		///<summary>
		///Sets the X-dimension (narrow element width) for a symbol in mm. It accepts values from 0.01 to 100.
		///</summary>
		///<value>The X dimension.</value>
		public A XDimension(Double xDimension)
		{
			this.Model.XDimension = xDimension;
			return (A)this;
		}
	}
}
