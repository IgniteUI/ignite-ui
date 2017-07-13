using System;
using System.Collections.Generic;
using System.Linq;

using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{

    /// <summary>
    /// A wrapper for creating a Financial Series with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The Type of the items in the data source.</typeparam>
    /// <typeparam name="M">The Type of the model to store configuration information.</typeparam>
    /// <typeparam name="A">The actual concrete Type of the wrapper.</typeparam>
    public abstract partial class FinancialSeries<T, M, A>
    : Series<T, M, A>
        where T : class
        where M : FinancialSeriesModel, new()
        where A : FinancialSeries<T, M, A>
    {
        /// <summary>
        /// Sets the data chart model <see cref="T:FinancialSeries.OpenMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A OpenMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;

            Model.OpenMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="T:FinancialSeries.HighMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A HighMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;

            Model.HighMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="T:FinancialSeries.LowMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A LowMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;

            Model.LowMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="T:FinancialSeries.CloseMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A CloseMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;

            Model.CloseMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the data chart model <see cref="T:FinancialSeries.VolumeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A VolumeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;

            Model.VolumeMemberPath = metadata.PropertyName;
            return (A)this;
        }
    }
}