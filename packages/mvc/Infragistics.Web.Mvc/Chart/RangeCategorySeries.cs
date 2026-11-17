using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Linq.Expressions;
using System.Web.Mvc;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper to configure a range category series with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    /// <typeparam name="M">The type of the model to store configuration data.</typeparam>
    /// <typeparam name="A">The actual concrete type of the wrapper.</typeparam>
    public abstract partial class RangeCategorySeries<T, M, A>
    : CategorySeries<T, M, A>
        where T : class
        where M : RangeCategorySeriesModel, new()
        where A : RangeCategorySeries<T, M, A>
    {
        /// <summary>
        /// Sets the data chart model <see cref="T:RangeCategorySeries.LowMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A LowMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.LowMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="T:RangeCategorySeries.HighMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A HighMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.HighMemberPath = metadata.PropertyName;
            return (A)this;
        }
    }
}