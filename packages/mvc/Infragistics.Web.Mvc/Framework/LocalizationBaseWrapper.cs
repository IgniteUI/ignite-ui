using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Framework
{
    /// <summary>
    /// Locale specific definition containing properties that can be chained. Implementation of the Fluent design pattern which allows the control locale, regional and language settings
    /// to be configured directly in the view
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <typeparam name="TOut"></typeparam>
    public abstract class LocalizationBaseWrapper<T, TOut>
            where T : LocalizationBaseModel, new()
            where TOut : LocalizationBaseWrapper<T, TOut>
    {

            #region Public properties
            /// <summary>
            /// a reference to the model where all configurations are set as properties
            /// </summary>
            public T Model { get; set; }
            #endregion

            #region Setters (Chaining)
            /// <summary>
            ///Set control language. Possible values are: "en", "bg", "ru", "ja", "fr", "es", "de"
            /// </summary>
            /// <param name="language"></param>
            /// <returns></returns>
            public TOut Language(string language)
            {
                this.Model.Language = language;
                return this as TOut;
            }

            /// <summary>
            ///Set control regional. Example: "en" or "en-GB"
            /// </summary>
            /// <param name="regional"></param>
            /// <returns></returns>       
            public TOut Regional(string regional)
            {
                this.Model.Regional = regional;
                return this as TOut;
            }
            /// <summary>
            ///Set control locale.
            /// </summary>
            /// <param name="locale"></param>
            /// <returns></returns>   
            public TOut Locale(string locale)
            {
                this.Model.Locale = locale;
                return this as TOut;
            }
   
   
            #endregion // chained methods


    }
    
}