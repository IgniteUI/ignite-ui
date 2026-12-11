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
    /// A wrapper for constructing a ScatterBase with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    /// <typeparam name="M">The type of the model to store configuration information.</typeparam>
    /// <typeparam name="A">The actual concrete type of the wrapper.</typeparam>
    public abstract partial class ScatterBase<T, M, A>
    : MarkerSeries<T, M, A>
        where T : class
        where M : ScatterBaseModel, new()
        where A : ScatterBase<T, M, A>
    {
        /// <summary>
        /// Sets the data chart model <see cref="T:ScatterBase.XMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A XMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.XMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="T:ScatterBase.YMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A YMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.YMemberPath = metadata.PropertyName;
            return (A)this;
        }

    }
}