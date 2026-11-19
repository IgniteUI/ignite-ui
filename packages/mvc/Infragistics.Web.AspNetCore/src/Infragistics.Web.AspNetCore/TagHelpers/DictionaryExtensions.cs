using System.Collections;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc.TagHelpers
{
    public static class DictionaryExtensions
    {
        /// <summary>
        /// Add a item to the <see cref="Microsoft.AspNetCore.Razor.TagHelpers.TagHelperContext.Items" />  collection of the specified type
        /// </summary>
        /// <typeparam name="T">The type</typeparam>
        /// <param name="dictionary">The <see cref="Microsoft.AspNetCore.Razor.TagHelpers.TagHelperContext.Items" /></param>
        /// <param name="value">Item value</param>
        internal static void Add<T>(this IDictionary<object, object> dictionary, object value)
        {
            dictionary.Add(typeof(T), value);
        }

        /// <summary>
        /// Used to access item from <see cref="Microsoft.AspNetCore.Razor.TagHelpers.TagHelperContext.Items" /> by type key
        /// </summary>
        /// <typeparam name="T">Item type</typeparam>
        /// <param name="dictionary">The <see cref="Microsoft.AspNetCore.Razor.TagHelpers.TagHelperContext.Items" /> collection </param>
        /// <returns>
        /// Cast item to T passed type form the collection if exists, else returns the type default value
        /// </returns>
        internal static T Get<T>(this IDictionary<object, object> dictionary)
        {

            T item = default(T);

            if (dictionary.ContainsKey(typeof(T)))
            {
                item = (T)dictionary[typeof(T)];
            }

            return item;
        }
    }
}
