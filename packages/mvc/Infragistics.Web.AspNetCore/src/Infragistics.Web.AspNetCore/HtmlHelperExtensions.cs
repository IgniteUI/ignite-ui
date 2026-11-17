using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc;
using System;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// extensions class to access all MVC wrappers
    /// </summary>
    public static class IHtmlHelperExtensions
    {
        /// <summary>
        /// All infragistics MVC wrappers can be controlled in a namespaced way from this extension.
        /// </summary>
        /// <typeparam name="TModel">The model Type.</typeparam>
        /// <param name="helper">The html helper of the view.</param>
        /// <returns>A new instance of the InfragisticsSuite helper.</returns>
        //public static InfragisticsSuite<TModel> Infragistics<TModel>(this IHtmlHelper<TModel> helper)
        //{
        //	return new InfragisticsSuite<TModel>(helper);
        //}
        public static InfragisticsSuite<TModel> Infragistics<TModel>(this IHtmlHelper<TModel> IHtmlHelper)
        {            
            return new InfragisticsSuite<TModel>(IHtmlHelper);
        }

    }
}