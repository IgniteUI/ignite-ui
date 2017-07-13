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
	///class describing waterfall series object.
	///</summary>
	public partial class WaterfallSeriesModel
		: HorizontalAnchoredCategorySeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the brush to use for negative portions of the series.
		///</summary>
		public string NegativeBrush
		{
			get
			{
				return GetJSLiteral("negativeBrush");
			}
			set
			{
				SetBrush("negativeBrush", value);
			}
		}

		///<summary>
		///Gets or sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public Double? RadiusX
		{
			get
			{
				return GetDouble("radiusX");
			}
			set
			{
				SetDouble("radiusX", value);
			}
		}

		///<summary>
		///Gets or sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public Double? RadiusY
		{
			get
			{
				return GetDouble("radiusY");
			}
			set
			{
				SetDouble("radiusY", value);
			}
		}

		///<summary>
		///Brush to use for outlining negative elements in the waterfall series.
		///</summary>
		public string NegativeOutline
		{
			get
			{
				return GetJSLiteral("negativeOutline");
			}
			set
			{
				SetBrush("negativeOutline", value);
			}
		}

#endregion
	}
}
