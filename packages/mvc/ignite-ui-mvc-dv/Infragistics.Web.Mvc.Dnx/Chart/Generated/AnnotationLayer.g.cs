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
	///wrapper around AnnotationLayerModel class
	///</summary>
	public abstract partial class AnnotationLayer<T, M, A>
		: Series<T, M, A>
		where T : class
		where M : AnnotationLayerModel, new()
		where A : AnnotationLayer<T, M, A>
	{
		///<summary>
		///Sets whether this series should take up an index for auto brush coloring.
		///</summary>
		public A UseIndex(bool useIndex)
		{
			this.Model.UseIndex = useIndex;
			return (A)this;
		}
		///<summary>
		///Sets whether this series interacts with the chart legend.
		///</summary>
		public A UseLegend(bool useLegend)
		{
			this.Model.UseLegend = useLegend;
			return (A)this;
		}
		///<summary>
		///Sets whether the series viewer's default crosshair should be disabled by the presence of this layer.
		///</summary>
		public A IsDefaultCrosshairDisabled(bool isDefaultCrosshairDisabled)
		{
			this.Model.IsDefaultCrosshairDisabled = isDefaultCrosshairDisabled;
			return (A)this;
		}
		///<summary>
		///Sets whether this layer renders as an overlay or not.
		///</summary>
		public A ShouldRenderAsOverlay(bool shouldRenderAsOverlay)
		{
			this.Model.ShouldRenderAsOverlay = shouldRenderAsOverlay;
			return (A)this;
		}
	}
}
