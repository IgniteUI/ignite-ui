using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq.Expressions;
using System.Reflection;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	public partial class GeographicScatterAreaSeries<T>
		: GeographicXYTriangulatingSeries<T, GeographicScatterAreaSeriesModel, GeographicScatterAreaSeries<T>>
		where T : class
	{

        /// <summary>
        /// Sets the series model <see cref="T:GeographicShapeSeriesBase.ShapeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public GeographicScatterAreaSeries<T> ColorMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.ColorMemberPath = metadata.PropertyName;
            return (GeographicScatterAreaSeries<T>)this;
        }

        /// <summary>
        /// Builds color scale property.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public GeographicScatterAreaSeries<T> ColorScale(Action<ColorScaleBuilder> builder)
        {
            ColorScaleBuilder colorScaleBuilder = new ColorScaleBuilder();
            builder(colorScaleBuilder);
            Model.ColorScale = colorScaleBuilder.ColorScale;
            return (GeographicScatterAreaSeries<T>)this;
        }
	}
}
