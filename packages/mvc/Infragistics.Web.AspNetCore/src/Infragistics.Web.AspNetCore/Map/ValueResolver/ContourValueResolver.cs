using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{

    /// <summary>
    /// Wrapper for <see cref="ContourValueResolverModel"/> model
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <remarks></remarks>
#if DNX4
    [Serializable]
#endif
    public class ContourValueResolver<T> 
        where T : ContourValueResolverModel, new()
	{

        private T _model = new T();
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        /// 
        public T Model { get { return _model; } }

	}
}
