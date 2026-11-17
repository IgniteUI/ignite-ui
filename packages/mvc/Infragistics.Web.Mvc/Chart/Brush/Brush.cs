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
    /// wrapper around the Brush class. Allows for the same methods to be defined as the property names
    /// </summary>
    [Serializable]
    public class Brush
    {

        private BrushModel _model = new BrushModel();

        /// <summary>
        /// The model to use to store configuration information.
        /// </summary>
        public BrushModel Model { get { return _model; } }

        /// <summary>
        /// Sets the Brush model <see cref="BrushModel.Type"/>.
        /// </summary>
        /// <param name="type">The Brush type.</param>
        /// <returns>self</returns>
        public Brush Type(BrushType? type)
        {
            this.Model.Type = type;
            return this;
        }

        /// <summary>
        /// Sets the Brush model <see cref="BrushModel.ColorStops"/>.
        /// </summary>
        /// <param name="builder">The builder.</param>
        /// <returns>self</returns>
        public Brush ColorStops(Action<ColorStopsBuilder> builder)
        {
            ColorStopsBuilder b = new ColorStopsBuilder();
            builder(b);
            Model.ColorStops = b.ColorStops;
            return this;
        }

        /// <summary>
        /// Sets the Brush model <see cref="BrushModel.StartPoint"/>.
        /// </summary>
        /// <param name="x">The x coordinate.</param>
        /// <param name="y">The y coordinate.</param>
        /// <returns>self</returns>
        public Brush StartPoint(double x, double y)
        {
            PointModel point = new PointModel(x, y);
            this.Model.StartPoint = point;
            return this;
        }

        /// <summary>
        /// Sets the Brush model <see cref="BrushModel.EndPoint"/>.
        /// </summary>
        /// <param name="x">The x coordinate.</param>
        /// <param name="y">The y coordinate.</param>
        /// <returns>self</returns>
        public Brush EndPoint(double x, double y)
        {
            PointModel point = new PointModel(x, y);
            this.Model.EndPoint = point;
            return this;
        }
    }
}