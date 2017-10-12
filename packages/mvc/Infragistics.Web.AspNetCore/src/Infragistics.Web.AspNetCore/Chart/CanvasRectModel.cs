using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Represents a rectangle in a canvas. 
    /// </summary>
#if MOBILE
    public partial class CanvasRectModel : MobileModelBase
#else
    public partial class CanvasRectModel : ModelBase
#endif
    {
        /// <summary>
        /// Initializes a new instance of the CanvasRectModel class. 
        /// </summary>
        public CanvasRectModel(double left, double top, double width, double height)
        {
            this.Left = left;
            this.Top = top;
            this.Height = height;
            this.Width = width;
        }

        /// <summary>
        /// Initializes a new instance of the CanvasRectModel class. 
        /// </summary>
        public CanvasRectModel()
        {
        }
        ///<summary>
        ///A number between 0 and 1 determining the left margin of the rectangle.
        ///</summary>
        public double? Left
        {
            get
            {
                return GetDouble("left");
            }
            set
            {
                SetDouble("left", value);
            }
        }
        ///<summary>
        ///A number between 0 and 1 determining the top margin of the rectangle.
        ///</summary>
        public double? Top
        {
            get
            {
                return GetDouble("top");
            }
            set
            {
                SetDouble("top", value);
            }
        }
        ///<summary>
        ///A number between 0 and 1 determining the width of the rectangle.
        ///</summary>
        public double? Width
        {
            get
            {
                return GetDouble("width");
            }
            set
            {
                SetDouble("width", value);
            }
        }
        ///<summary>
        ///A number between 0 and 1 determining the height of the rectangle.
        ///</summary>
        public double? Height
        {
            get
            {
                return GetDouble("height");
            }
            set
            {
                SetDouble("height", value);
            }
        }
    }
}