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
	///class describing data chart object.
	///</summary>
	public partial class DataChartModel
		: SeriesViewerModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether to use a square aspect ratio for the chart. This is locked to true for polar and radial charts.
		///</summary>
		public bool? IsSquare
		{
			get
			{
				return GetBool("isSquare");
			}
			set
			{
				SetBool("isSquare", value);
			}
		}

		///<summary>
		///Gets or sets how grid lines are rendered in relation to series.
		///<para>This is a dependency property.</para>
		///</summary>
		public GridMode? GridMode
		{
			get
			{
				return GetStringEnum<GridMode>("gridMode");
			}
			set
			{
				this.SetCamelizedStringEnum("gridMode", value);
			}
		}

		///<summary>
		///Gets or sets a value indicating whether grid and tick lines are aligned to device pixels.
		///</summary>
		///<value>
		///<c>true</c> if grid and tick lines are aligned to device pixels; otherwise, <c>false</c>.
		///</value>
		public bool? AlignsGridLinesToPixels
		{
			get
			{
				return GetBool("alignsGridLinesToPixels");
			}
			set
			{
				SetBool("alignsGridLinesToPixels", value);
			}
		}

		///<summary>
		///Gets or sets the DefaultAxisStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.Stroke" /> is set.
		///</remarks>
		public string DefaultAxisStroke
		{
			get
			{
				return GetJSLiteral("defaultAxisStroke");
			}
			set
			{
				SetBrush("defaultAxisStroke", value);
			}
		}

		///<summary>
		///Gets or sets the DefaultAxisMajorStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisMajorStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.MajorStroke" /> is set.
		///</remarks>
		public string DefaultAxisMajorStroke
		{
			get
			{
				return GetJSLiteral("defaultAxisMajorStroke");
			}
			set
			{
				SetBrush("defaultAxisMajorStroke", value);
			}
		}

		///<summary>
		///Gets or sets the DefaultAxisMinorStroke property.
		///</summary>
		///<remarks>
		///The DefaultAxisMinorStroke property defines the brush which is used by the axes when no <see cref="P:Infragistics.Controls.Charts.Axis.MinorStroke" /> is set.
		///</remarks>
		public string DefaultAxisMinorStroke
		{
			get
			{
				return GetJSLiteral("defaultAxisMinorStroke");
			}
			set
			{
				SetBrush("defaultAxisMinorStroke", value);
			}
		}

		///<summary>
		///Margin applied to the left of the plot area.
		///</summary>
		public Double? PlotAreaMarginLeft
		{
			get
			{
				return GetDouble("plotAreaMarginLeft");
			}
			set
			{
				SetDouble("plotAreaMarginLeft", value);
			}
		}

		///<summary>
		///Margin applied above the plot area.
		///</summary>
		public Double? PlotAreaMarginTop
		{
			get
			{
				return GetDouble("plotAreaMarginTop");
			}
			set
			{
				SetDouble("plotAreaMarginTop", value);
			}
		}

		///<summary>
		///Margin applied to the right of the plot area.
		///</summary>
		public Double? PlotAreaMarginRight
		{
			get
			{
				return GetDouble("plotAreaMarginRight");
			}
			set
			{
				SetDouble("plotAreaMarginRight", value);
			}
		}

		///<summary>
		///Margin applied below the plot area.
		///</summary>
		public Double? PlotAreaMarginBottom
		{
			get
			{
				return GetDouble("plotAreaMarginBottom");
			}
			set
			{
				SetDouble("plotAreaMarginBottom", value);
			}
		}

#endregion
	}
}
