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
	///wrapper around ColumnSeriesModel class
	///</summary>
	public partial class ColumnSeries<T>
		: HorizontalAnchoredCategorySeries<T, ColumnSeriesModel, ColumnSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public ColumnSeries<T> RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return (ColumnSeries<T>)this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public ColumnSeries<T> RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return (ColumnSeries<T>)this;
		}
		///<summary>
		///The positioning logic to use for columns which have been consolidated into a single visual element.
		///</summary>
		public ColumnSeries<T> ConsolidatedColumnVerticalPosition(ConsolidatedItemsPosition consolidatedColumnVerticalPosition)
		{
			this.Model.ConsolidatedColumnVerticalPosition = consolidatedColumnVerticalPosition;
			return (ColumnSeries<T>)this;
		}
	}
}
