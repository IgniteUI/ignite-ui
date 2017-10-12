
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
    /// Stores configuration information for a category x axis.
    /// </summary>
    public partial class CategoryXAxisModel
    {
        /// <summary>
        /// Constructs an instance of a CategoryXAxisModel.
        /// </summary>
        public CategoryXAxisModel()
        {

        }

        /// <summary>
        /// Constructs an instance of a CategoryXAxisModel.
        /// </summary>
        /// <param name="name">axis name</param>
        /// <param name="label"> label of the axis</param>
        public CategoryXAxisModel(string name, string label)
        {
            this.Name = name;
            this.Label = label;
        }
    }
}

