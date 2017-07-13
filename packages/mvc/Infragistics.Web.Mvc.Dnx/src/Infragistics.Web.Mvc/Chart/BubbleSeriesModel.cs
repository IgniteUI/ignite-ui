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
    public partial class BubbleSeriesModel
        : ScatterBaseModel
    {
        #region Public Properties
        ///<summary>
        ///Gets or sets the fill scale property for the current bubble series.
        ///</summary>
        public FillScaleBaseModel FillScale
        {
            get
            {
                return GetValue<FillScaleBaseModel>("fillScale");
            }
            set
            {
                SetValue("fillScale", value);
            }
        }

        ///<summary>
        ///Gets or sets the radius scale property for the current bubble series.
        ///</summary>
        public SizeScaleModel RadiusScale
        {
            get
            {
                return GetValue<SizeScaleModel>("radiusScale");
            }
            set
            {
                SetValue("radiusScale", value);
            }
        }
        #endregion
    }
}
