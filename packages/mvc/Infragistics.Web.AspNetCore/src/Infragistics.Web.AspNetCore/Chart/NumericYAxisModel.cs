#region usings
using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Stores configuration information for a numeric y axis.
    /// </summary>
    public partial class NumericYAxisModel
    {
        /// <summary>
        /// Constructs an instance of a NumericYAxisModel
        /// </summary>
        public NumericYAxisModel()
        {

        }

        /// <summary>
        /// Constructs an instance of a NumericYAxis Model.
        /// </summary>
        public NumericYAxisModel(string name)
        {
            //    this.AxisType = Type;
            this.Name = name;
        }

    }
}