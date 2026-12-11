using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Stores configuration information for a SeriesViewer.
    /// </summary>
#if MOBILE
    public partial class SeriesViewerModel : MobileModelBase
#else
    public partial class SeriesViewerModel : ModelBase
#endif
    {

        #region Constructors

        protected SeriesViewerModel()
        {

        }

        protected SeriesViewerModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion

        /// <summary>
        /// A rectangle representing the portion of the chart currently in view.
        /// </summary>
        /// <remarks>
        /// A rectangle at X=0, Y=0 with a Height and Width of 1 implies the entire plotting area is in view.  A Height and Width of .5 would imply that the view is halfway zoomed in.
        /// </remarks>
        [HtmlAttributeNotBound]
        public CanvasRectModel WindowRect
        {
            get
            {
                return GetValue<CanvasRectModel>("windowRect");
            }
            set
            {
                SetValue<CanvasRectModel>("windowRect", value);
            }
        }
        public Double? WindowScaleHorizontal
        {
            get
            {
                return GetDouble("windowScaleHorizontal");
            }
            set
            {
                SetDouble("windowScaleHorizontal", value);
            }
        }


        public Double? WindowScaleVertical
        {
            get
            {
                return GetDouble("windowScaleVertical");
            }
            set
            {
                SetDouble("windowScaleVertical", value);
            }
        }
        public bool? HorizontalZoomable
        {
            get
            {
                return GetBool("horizontalZoomable");
            }
            set
            {
                SetBool("horizontalZoomable", value);
            }
        }
        public bool? VerticalZoomable
        {
            get
            {
                return GetBool("verticalZoomable");
            }
            set
            {
                SetBool("verticalZoomable", value);
            }
        }
    }
}