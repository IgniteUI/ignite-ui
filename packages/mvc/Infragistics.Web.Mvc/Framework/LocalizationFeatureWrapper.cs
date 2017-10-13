using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Framework
{
    /// <summary>
    /// Locale features specific definition containing properties that can be chained. Implementation of the Fluent design pattern which allows the control locale, regional and language settings
    /// to be configured directly in the view
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <typeparam name="TOut"></typeparam>
    public abstract class LocalizationFeatureWrapper<T, TOut>
            where T : LocalizationBaseModel, new()
        where TOut : LocalizationFeatureWrapper<T, TOut>
    {

            #region Public properties
            /// <summary>
            /// a reference to the model where all configurations are set as properties
            /// </summary>
            internal T f = new T();
            #endregion

            #region Setters (Chaining)

            /// <summary>
            ///Set control locale.
            /// </summary>
            /// <param name="locale"></param>
            /// <returns></returns>  
            public TOut Locale(string locale)
            {
                this.f.Locale = locale;
                return this as TOut;
            }
            #endregion // chained methods


    }
    
}