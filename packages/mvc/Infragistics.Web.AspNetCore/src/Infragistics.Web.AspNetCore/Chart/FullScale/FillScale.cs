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
    /// Wrapper for <see cref="FillScaleBaseModel"/> model
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <remarks></remarks>
#if DNX4
    [Serializable]
#endif
    public class FillScale<T> 
        where T : FillScaleBaseModel, new()
	{

        private T _model = new T();
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        /// 
        public T Model { get { return _model; } }


        /// <summary>
        /// Sets the FillScaleBaseModel <see cref="FillScaleBaseModel.Brushes"/>.
        /// </summary>
        /// <param name="brushes">The brushes.</param>
        /// <returns>self</returns>
        public FillScale<T> Brushes(List<string> brushes)
        {
            this.Model.Brushes = brushes;
            return (FillScale<T>)this;
        }
	}
}
