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
	///class describing annotation layer object.
	///</summary>
	public abstract partial class AnnotationLayerModel
		: SeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether this series should take up an index for auto brush coloring.
		///</summary>
		public bool? UseIndex
		{
			get
			{
				return GetBool("useIndex");
			}
			set
			{
				SetBool("useIndex", value);
			}
		}

		///<summary>
		///Gets or sets whether this series interacts with the chart legend.
		///</summary>
		public bool? UseLegend
		{
			get
			{
				return GetBool("useLegend");
			}
			set
			{
				SetBool("useLegend", value);
			}
		}

		///<summary>
		///Gets or sets whether the series viewer's default crosshair should be disabled by the presence of this layer.
		///</summary>
		public bool? IsDefaultCrosshairDisabled
		{
			get
			{
				return GetBool("isDefaultCrosshairDisabled");
			}
			set
			{
				SetBool("isDefaultCrosshairDisabled", value);
			}
		}

		///<summary>
		///Gets or sets whether this layer renders as an overlay or not.
		///</summary>
		public bool? ShouldRenderAsOverlay
		{
			get
			{
				return GetBool("shouldRenderAsOverlay");
			}
			set
			{
				SetBool("shouldRenderAsOverlay", value);
			}
		}

#endregion
	}
}
