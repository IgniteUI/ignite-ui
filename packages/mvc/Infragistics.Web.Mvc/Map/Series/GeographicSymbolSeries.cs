using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	public partial class GeographicSymbolSeries<T>
		: GeographicMapSeriesHost<T, GeographicSymbolSeriesModel, GeographicSymbolSeries<T>>
		where T : class
	{
        /// <summary>
    /// Sets the series model <see cref="T:GeographicSymbolSeries.LatitudeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public GeographicSymbolSeries<T> LatitudeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.LatitudeMemberPath = metadata.PropertyName;
            return (GeographicSymbolSeries<T>)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:GeographicSymbolSeries.LongitudeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public GeographicSymbolSeries<T> LongitudeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.LongitudeMemberPath = metadata.PropertyName;
            return (GeographicSymbolSeries<T>)this;
        }
        ///<summary>
        ///Sets the marker template for the current series object.
        ///</summary>
        public GeographicSymbolSeries<T> MarkerTemplate(string markerTemplate)
        {
            this.Model.MarkerTemplate = markerTemplate;
            return (GeographicSymbolSeries<T>)this;
        }
    }
}
