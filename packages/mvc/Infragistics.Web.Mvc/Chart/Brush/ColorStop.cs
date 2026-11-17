using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// wrapper around the ColorStop class. Allows for the same methods to be defined as the property names
    /// </summary>
    [Serializable]
    public class ColorStop
    {

        private ColorStopModel _model = new ColorStopModel();

        /// <summary>
        /// The model to use to store configuration information.
        /// </summary>
        public ColorStopModel Model { get { return _model; } }

        /// <summary>
        /// Sets the ColorStop model <see cref="ColorStopModel.Color"/>.
        /// </summary>
        /// <param name="color">The ColorStop color.</param>
        /// <returns>self</returns>
        public ColorStop Color(string color)
        {
            this.Model.Color = color;
            return this;
        }

        /// <summary>
        /// Sets the ColorStop model <see cref="ColorStopModel.Offset"/>.
        /// </summary>
        /// <param name="offset">The ColorStop offset.</param>
        /// <returns>self</returns>
        public ColorStop Offset(double offset)
        {
            this.Model.Offset = offset;
            return this;
        }
    }
}