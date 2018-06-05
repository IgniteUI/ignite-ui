using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// the GridColumnLayoutModel class extends the GridModel, by adding properties 
    /// such as Key and ForeignKey
    /// </summary>
    public class GridColumnLayoutModel : GridModel, IGridColumnLayoutModel
    {
        public GridColumnLayoutModel()
        {

        }
        public GridColumnLayoutModel(IHtmlHelper helper) : base(helper)
        {

        }

        /// <summary>
        /// defines the property where children are located in the parent entity
        /// </summary>
        public string Key
        {
            get { return GetString("key"); }
            set { SetString("key", value); }
        }
    }
}
