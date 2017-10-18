using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    public abstract partial class GeographicShapeSeriesBaseModel
        : GeographicMapSeriesHostModel
    {
        #region Public Properties
        /// <summary>
        /// Gets or sets the Type of the shapefile source uri.
        /// </summary>
        /// <value>The Type of the response data.</value>
        public string ShapeDataSource
        {
            get
            {
                return GetString("shapeDataSource");
            }
            set
            {
                SetString("shapeDataSource", value);
            }
        }

        /// <summary>
        /// Gets or sets the Type of the database source uri.
        /// </summary>
        /// <value>The Type of the response data.</value>
        public string DatabaseSource
        {
            get
            {
                return GetString("databaseSource");
            }
            set
            {
                SetString("databaseSource", value);
            }
        }

        /// <summary>
        /// Gets or sets default style to apply to all Shapes in the series.
        /// </summary>
        public ShapeStyleModel ShapeStyle
        {
            get
            {
                return GetValueModel<ShapeStyleModel>("shapeStyle");
            }
            set
            {
                SetModel("shapeStyle", value);
            }
        }

        /// <summary>
        /// Gets or sets the StyleSelector which is used to select a style for each Shape.
        /// </summary>
        public string ShapeStyleSelector
        {
            get
            {
                return GetJSLiteral("shapeStyleSelector");
            }
            set
            {
                SetJSLiteral("shapeStyleSelector", value);
            }
        }

        #endregion
    }

    #region ShapeStyleModel
    /// <summary>
    /// Stores configuration information for shape style.
    /// </summary>
    public class ShapeStyleModel : ModelBase
    {
        /// <summary>
        /// Gets or sets the stroke applied to the shape
        /// </summary>
        public string Stroke
        {
            get
            {
                return GetString("stroke");
            }
            set
            {
                SetString("stroke", value);
            }
        }
        /// <summary>
        /// Gets or sets the fill applied to the shape
        /// </summary>
        public string Fill
        {
            get
            {
                return GetString("fill");
            }
            set
            {
                SetString("fill", value);
            }
        }
        /// <summary>
        /// Gets or sets the thickness applied to the shape
        /// </summary>
        public double? Thickness
        {
            get
            {
                return GetDouble("thickness");
            }
            set
            {
                SetDouble("thickness", value);
            }
        }
        /// <summary>
        /// Gets or sets the opacity applied to the shape
        /// </summary>
        public double? Opacity
        {
            get
            {
                return GetDouble("opacity");
            }
            set
            {
                SetDouble("opacity", value);
            }
        }
    }
    #endregion
}
