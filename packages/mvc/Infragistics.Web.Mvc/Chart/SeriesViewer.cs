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
    /// A wrapper to provide a fluent interface for a SeriesViewer.
    /// </summary>
    /// <typeparam name="T">The type of the data items in the data source.</typeparam>
    /// <typeparam name="M">The type of the model for this wrapper.</typeparam>
    /// <typeparam name="A">The actual concrete wrapper type.</typeparam>
    public partial class SeriesViewer<T,M,A>
        where T : class
        where M : SeriesViewerModel, new()
        where A : SeriesViewer<T,M,A>
    {
        /// <summary>
        /// The model in which to store the series data.
        /// </summary>
        protected M _model = new M();
        /// <summary>
        /// The model in which to store series data.
        /// </summary>
        public M Model { get { return _model; } }

        /// <summary>
        /// Sets the rectangle representing the portion of the chart currently in view.
        /// </summary>
        /// <param name="left">A number between 0 and 1 determining the left margin of the rectangle.</param>
        /// <param name="top">A number between 0 and 1 determining the top margin of the rectangle.</param>
        /// <param name="width">A number between 0 and 1 determining the width of the rectangle.</param>
        /// <param name="height">A number between 0 and 1 determining the height of the rectangle.</param>
        /// <returns>self</returns>
        public A WindowRect(double left, double top, double width, double height)
        {
            CanvasRectModel rectModel = new CanvasRectModel(left, top, width, height);
            Model.WindowRect = rectModel;
            return (A)this;
        }
        public A WindowScaleHorizontal(Double windowScaleHorizontal)
        {
            this.Model.WindowScaleHorizontal = windowScaleHorizontal;
            return (A)this;
        }
        public A WindowScaleVertical(Double windowScaleVertical)
        {
            this.Model.WindowScaleVertical = windowScaleVertical;
            return (A)this;
        }
        public A HorizontalZoomable(bool horizontalZoomable)
        {
            this.Model.HorizontalZoomable = horizontalZoomable;
            return (A)this;
        }
        public A VerticalZoomable(bool verticalZoomable)
        {
            this.Model.VerticalZoomable = verticalZoomable;
            return (A)this;
        }
    }
}