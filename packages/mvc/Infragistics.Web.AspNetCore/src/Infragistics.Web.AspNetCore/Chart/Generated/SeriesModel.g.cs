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
	///class describing series object.
	///</summary>
	public abstract partial class SeriesModel
	{
#region Public Properties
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
		///Gets or sets the duration of the current series's morph.
		///<para>This is a dependency property.</para>
		///</summary>
		public Int32? TransitionDuration
		{
			get
			{
				return GetInt("transitionDuration");
			}
			set
			{
				SetInt("transitionDuration", value);
			}
		}

		///<summary>
		///Gets or sets the current series object's rendering resolution.
		///</summary>
		public Double? Resolution
		{
			get
			{
				return GetDouble("resolution");
			}
			set
			{
				SetDouble("resolution", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the series.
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
		///Gets or sets whether highlighting should be enabled for this series, if this type of series supports highlighting.
		///</summary>
		public bool? IsHighlightingEnabled
		{
			get
			{
				return GetBool("isHighlightingEnabled");
			}
			set
			{
				SetBool("isHighlightingEnabled", value);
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
		///This property is ignored when <see cref="P:Infragistics.Controls.Charts.Series.UseSingleShadow" /> is set to true.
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
		///Gets or sets whether drop shadow is applied to the whole series visual or to each of the individual shapes forming the series.
		///</summary>
		///<remarks>
		///When this property is set to true, no <see cref="P:Infragistics.Controls.Charts.Series.ShadowBlur" /> is applied.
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
		///Gets or sets the opacity applied to the area fill visual.
		///</summary>
		///<value>
		///A double in the range 0, 1. The default is NaN.
		///</value>
		///<remarks>
		///This property only applies to series that have area visual.
		///</remarks>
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
		///Gets if the default tooltip has been selected for display.
		///</summary>
		public bool? IsDefaultToolTipSelected
		{
			get
			{
				return GetBool("isDefaultToolTipSelected");
			}
			set
			{
				SetBool("isDefaultToolTipSelected", value);
			}
		}

		///<summary>
		///Gets or sets the duration of the current series's transition in morph.
		///<para>This is a dependency property.</para>
		///</summary>
		public Int32? TransitionInDuration
		{
			get
			{
				return GetInt("transitionInDuration");
			}
			set
			{
				SetInt("transitionInDuration", value);
			}
		}

		///<summary>
		///Gets or sets the duration of the current series's transition in morph.
		///<para>This is a dependency property.</para>
		///</summary>
		public TransitionInSpeedType? TransitionInSpeedType
		{
			get
			{
				return GetStringEnum<TransitionInSpeedType>("transitionInSpeedType");
			}
			set
			{
				this.SetCamelizedStringEnum("transitionInSpeedType", value);
			}
		}

		///<summary>
		///Gets or sets whether the series should expect that properties in its items source may be functions that need to be
		///evaluated to yield their value. This defaults to false, as there will be a subtle performance impact to using this feature.
		///This value must be set before assigning an item's source to take effect.
		///</summary>
		public bool? ExpectFunctions
		{
			get
			{
				return GetBool("expectFunctions");
			}
			set
			{
				SetBool("expectFunctions", value);
			}
		}

		///<summary>
		///Method of hit testing to use when pointing to items in this series.
		///</summary>
		public SeriesHitTestMode? HitTestMode
		{
			get
			{
				return GetStringEnum<SeriesHitTestMode>("hitTestMode");
			}
			set
			{
				this.SetCamelizedStringEnum("hitTestMode", value);
			}
		}

#endregion
	}
}
