using System;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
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
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public GeographicSymbolSeries<T> LatitudeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;
            Model.LatitudeMemberPath = metadata.PropertyName;
            return (GeographicSymbolSeries<T>)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:GeographicSymbolSeries.LongitudeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public GeographicSymbolSeries<T> LongitudeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;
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
