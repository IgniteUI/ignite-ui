using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	public partial class BubbleSeries<T>
		: ScatterBase<T, BubbleSeriesModel, BubbleSeries<T>>
		where T : class
	{
        /// <summary>
        /// Builds fill scale of the bubble series.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public BubbleSeries<T> FillScale(Action<FillScaleBuilder> builder)
        {
            FillScaleBuilder fillScaleBuilder = new FillScaleBuilder();
            builder(fillScaleBuilder);
            Model.FillScale = fillScaleBuilder.FillScale;
            return (BubbleSeries<T>)this;
        }

        /// <summary>
        /// Builds fill scale of the bubble series.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public BubbleSeries<T> RadiusScale(Action<SizeScale> builder)
        {
            SizeScale b = new SizeScale();
            builder(b);
            Model.RadiusScale = b.Model;
            return (BubbleSeries<T>)this;
        }
	}
}
