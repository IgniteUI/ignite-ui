using System;

using System.Linq.Expressions;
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
    /// A wrapper to configure an anchored category series with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    /// <typeparam name="M">The type of the model to store the configuration data.</typeparam>
    /// <typeparam name="A">The actual concrete Type of the wrapper.</typeparam>
    public abstract partial class AnchoredCategorySeries<T, M, A>
        : CategorySeries<T, M, A>
        where T : class
        where M : AnchoredCategorySeriesModel, new()
        where A : AnchoredCategorySeries<T, M, A>
    {
        /// <summary>
        /// Sets the data chart model <see cref="T:AnchoredCategorySeries.ValueMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A ValueMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;           
            Model.ValueMemberPath = metadata.PropertyName;
            return (A)this;
        }
    }
}