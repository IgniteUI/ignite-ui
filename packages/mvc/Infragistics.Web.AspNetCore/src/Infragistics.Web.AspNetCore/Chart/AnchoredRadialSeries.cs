using System;
using System.Collections.Generic;
using System.Linq;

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
    /// <summary>
    /// A wrapper for configuring an anchored radial series with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The Type of the items in the data source.</typeparam>
    /// <typeparam name="M">The Type of the model to store configuration data.</typeparam>
    /// <typeparam name="A">The actual concrete Type of the wrapper.</typeparam>
    public abstract partial class AnchoredRadialSeries<T, M, A>
    : RadialBase<T, M, A>
        where T : class
        where M : AnchoredRadialSeriesModel, new()
        where A : AnchoredRadialSeries<T, M, A>
    {

        /// <summary>
        /// Sets the data chart model <see cref="T:AnchoredRadialSeries.ValueMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A ValueMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;
            // ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.ValueMemberPath = metadata.PropertyName;
            return (A)this;
        }
    }
}