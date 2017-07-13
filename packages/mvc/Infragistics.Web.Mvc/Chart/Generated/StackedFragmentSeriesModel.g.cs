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
	///class describing stacked fragmentseries object.
	///</summary>
	public partial class StackedFragmentSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the brush of the stacked fragment.
		///</summary>
		public string Brush
		{
			get
			{
				return GetJSLiteral("brush");
			}
			set
			{
				SetBrush("brush", value);
			}
		}

		///<summary>
		///Gets or sets the PenLineCap enumeration value that specifies how the current series object's dash ends are drawn. 
		///</summary>
		public PenLineCap? DashCap
		{
			get
			{
				return GetStringEnum<PenLineCap>("dashCap");
			}
			set
			{
				this.SetCamelizedStringEnum("dashCap", value);
			}
		}

		///<summary>
		///Gets or sets whether drop shadow should be enabled for this series.
		///</summary>
		public bool? IsDropShadowEnabled
		{
			get
			{
				return GetBool("isDropShadowEnabled");
			}
			set
			{
				SetBool("isDropShadowEnabled", value);
			}
		}

		///<summary>
		///Gets or sets the shadow blur.
		///</summary>
		///<remarks>
		///This property is ignored when <see cref="P:Infragistics.Controls.Charts.StackedFragmentSeries.UseSingleShadow" /> is set to true.
		///</remarks>
		public Double? ShadowBlur
		{
			get
			{
				return GetDouble("shadowBlur");
			}
			set
			{
				SetDouble("shadowBlur", value);
			}
		}

		///<summary>
		///Gets or sets whether drop shadow is applied to the whole StackedFragmentSeries visual or to each of the individual shapes forming the StackedFragmentSeries.
		///</summary>
		///<remarks>
		///When this property is set to true, no <see cref="P:Infragistics.Controls.Charts.StackedFragmentSeries.ShadowBlur" /> is applied.
		///</remarks>
		public bool? UseSingleShadow
		{
			get
			{
				return GetBool("useSingleShadow");
			}
			set
			{
				SetBool("useSingleShadow", value);
			}
		}

		///<summary>
		///Gets or sets the drop shadow x-offset.
		///</summary>
		public Double? ShadowOffsetX
		{
			get
			{
				return GetDouble("shadowOffsetX");
			}
			set
			{
				SetDouble("shadowOffsetX", value);
			}
		}

		///<summary>
		///Gets or sets the drop shadow y-offset.
		///</summary>
		public Double? ShadowOffsetY
		{
			get
			{
				return GetDouble("shadowOffsetY");
			}
			set
			{
				SetDouble("shadowOffsetY", value);
			}
		}

		///<summary>
		///The style of the end point of any lines or polylines representing this series.
		///</summary>
		///<remarks>
		///Not every series type has a line at which it would be appropriate to display an end cap, so this property does not affect every series type.  LineSeries, for example, is affected by EndCap, but ColumnSeries is not.
		///</remarks>
		public PenLineCap? EndCap
		{
			get
			{
				return GetStringEnum<PenLineCap>("endCap");
			}
			set
			{
				this.SetCamelizedStringEnum("endCap", value);
			}
		}

		///<summary>
		///Gets or sets whether the series receives mouse events.
		///</summary>
		public bool? IsHitTestVisible
		{
			get
			{
				return GetBool("isHitTestVisible");
			}
			set
			{
				SetBool("isHitTestVisible", value);
			}
		}

		///<summary>
		///Gets or sets the legend item visibility for the current series object.
		///</summary>
		public Visibility? LegendItemVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("legendItemVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("legendItemVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public string MarkerBrush
		{
			get
			{
				return GetJSLiteral("markerBrush");
			}
			set
			{
				SetBrush("markerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public string MarkerOutline
		{
			get
			{
				return GetJSLiteral("markerOutline");
			}
			set
			{
				SetBrush("markerOutline", value);
			}
		}

		///<summary>
		///Gets or sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public MarkerType? MarkerType
		{
			get
			{
				return GetStringEnum<MarkerType>("markerType");
			}
			set
			{
				this.SetCamelizedStringEnum("markerType", value);
			}
		}

		///<summary>
		///Gets or sets the Name of the stacked fragment.
		///</summary>
		public string Name
		{
			get
			{
				return GetString("name");
			}
			set
			{
				SetString("name", value);
			}
		}

		///<summary>
		///Gets or sets the Opacity of the stacked fragment.
		///</summary>
		public Double? Opacity
		{
			get
			{
				return GetDouble("opacity");
			}
			set
			{
				SetDouble("opacity", value);
			}
		}

		///<summary>
		///Gets or sets the OpacityMask of the stacked fragment.
		///</summary>
		public string OpacityMask
		{
			get
			{
				return GetJSLiteral("opacityMask");
			}
			set
			{
				SetBrush("opacityMask", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the outline of the series.
		///</summary>
		///<remarks>Some series types, such as LineSeries, do not display outlines.  Therefore, this property does not affect some charts.</remarks>
		public string Outline
		{
			get
			{
				return GetJSLiteral("outline");
			}
			set
			{
				SetBrush("outline", value);
			}
		}

		///<summary>
		///Gets or sets the AreaFillOpacity of the stacked fragment. This property only applies for area-like series.
		///</summary>
		public Double? AreaFillOpacity
		{
			get
			{
				return GetDouble("areaFillOpacity");
			}
			set
			{
				SetDouble("areaFillOpacity", value);
			}
		}

		///<summary>
		///Gets or sets the x-radius of the ellipse that is used to round the corners of the column. This only applies to Bar and Column series.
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
		///Gets or sets the y-radius of the ellipse that is used to round the corners of the column. This only applies to Bar and Column series.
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
		///The style of the starting point of any lines or polylines representing this series.
		///</summary>
		///<remarks>
		///Not every series type has a line at which it would be appropriate to display a start cap, so this property does not affect every series type.  LineSeries, for example, is affected by StartCap, but ColumnSeries is not.
		///</remarks>
		public PenLineCap? StartCap
		{
			get
			{
				return GetStringEnum<PenLineCap>("startCap");
			}
			set
			{
				this.SetCamelizedStringEnum("startCap", value);
			}
		}

		///<summary>
		///Gets or sets the width of the current series object's line thickness.
		///</summary>
		public Double? Thickness
		{
			get
			{
				return GetDouble("thickness");
			}
			set
			{
				SetDouble("thickness", value);
			}
		}

		///<summary>
		///Gets or sets the marker type for the current series object.
		///</summary>
		public bool? UseLightweightMarkers
		{
			get
			{
				return GetBool("useLightweightMarkers");
			}
			set
			{
				SetBool("useLightweightMarkers", value);
			}
		}

		///<summary>
		///Gets or sets the value mapping property for the current series object.
		///</summary>
		public string ValueMemberPath
		{
			get
			{
				return GetString("valueMemberPath");
			}
			set
			{
				SetString("valueMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the Visibility of the stacked fragment.
		///</summary>
		public Visibility? Visibility
		{
			get
			{
				return GetStringEnum<Visibility>("visibility");
			}
			set
			{
				this.SetCamelizedStringEnum("visibility", value);
			}
		}

#endregion
	}
}
