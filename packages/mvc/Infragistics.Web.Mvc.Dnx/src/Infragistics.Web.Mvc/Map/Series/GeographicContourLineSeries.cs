using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq.Expressions;
using System.Reflection;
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
    ///<summary>
    ///wrapper around GeographicContourLineSeriesModel class
    ///</summary>
    public partial class GeographicContourLineSeries<T>
        : GeographicXYTriangulatingSeries<T, GeographicContourLineSeriesModel, GeographicContourLineSeries<T>>
		where T : class
	{

        ///<summary>
        ///The name of the property from which to retrieve the numeric values.
        ///</summary>
        public GeographicContourLineSeries<T> ValueMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;
            Model.ValueMemberPath = metadata.PropertyName;
            return (GeographicContourLineSeries<T>)this;
        }

        /// <summary>
        /// Builds fill scale property.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public GeographicContourLineSeries<T> FillScale(Action<FillScaleBuilder> builder)
        {
            FillScaleBuilder fillScaleBuilder = new FillScaleBuilder();
            builder(fillScaleBuilder);
            Model.FillScale = fillScaleBuilder.FillScale;
            return (GeographicContourLineSeries<T>)this;
        }

        /// <summary>
        /// Builds value resolver property.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public GeographicContourLineSeries<T> ValueResolver(Action<ContourValueResolverBuilder> builder)
        {
            ContourValueResolverBuilder valueResolverBuilder = new ContourValueResolverBuilder();
            builder(valueResolverBuilder);
            Model.ValueResolver = valueResolverBuilder.ValueResolver;
            return (GeographicContourLineSeries<T>)this;
        }
	}
}
