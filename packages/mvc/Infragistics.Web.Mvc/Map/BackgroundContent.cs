#region usings
using System;
using System.Collections.Generic;
using System.Web;
using System.Linq.Expressions;
using System.Web.Mvc;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    ///<summary>
    /// wrapper around the BackgroundContent class. Allows for the same methods to be defined as the property names
    /// </summary>
    [Serializable]
    public class BackgroundContent<T>
        where T : BackgroundContentModel, new()
    {

        private T _model = new T();
        /// <summary>
        /// The model to use to store configuration data.
        /// </summary>
        public T Model { get { return _model; } }

    }
}