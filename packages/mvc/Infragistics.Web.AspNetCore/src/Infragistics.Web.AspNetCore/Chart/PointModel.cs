using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Represents a point in a canvas. 
    /// </summary>
#if MOBILE
	public class PointModel : MobileModelBase
#else
    public class PointModel : ModelBase
#endif
    {
        /// <summary>
        /// Initializes a new instance of the PointModel class. 
        /// </summary>
        public PointModel(double x, double y)
        {
            this.X = x;
            this.Y = y;
        }

        /// <summary>
        /// Initializes a new instance of the PointModel class. 
        /// </summary>
        public PointModel()
        {
        }

        ///<summary>
        ///Gets or sets the X of the cross hair point (in world coordinates).
        ///</summary>
        public double? X
        {
            get
            {
                return GetDouble("x");
            }
            set
            {
                SetDouble("x", value);
            }
        }
        ///<summary>
        ///Gets or sets the Y of the cross hair point (in world coordinates).
        ///</summary>
        public double? Y
        {
            get
            {
                return GetDouble("y");
            }
            set
            {
                SetDouble("y", value);
            }
        }
    }
}
