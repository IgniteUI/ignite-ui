using System;
using System.Collections.Generic;
using System.Linq;

using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the custom toolbar.
    /// </summary>
    public class ToolbarCustomItemModel : ModelBase, IToolbarItem
    {
        /// <summary>
        /// Sets the Type of the custom toolbar item.
        /// </summary>
        public ToolbarItemType Type
        {
            get { return GetValue<ToolbarItemType>("type"); }
            set { SetValue("type", value); }
        }

        /// <summary>
        /// Sets the name of the custom toolbar item.
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
        }

        //TODO: change Type
        /// <summary>
        /// Sets the handler of the custom toolbar item.
        /// </summary>
        public string Handler
        {   get { return GetString("handler"); }
            set { SetJSLiteral("handler", value); }
        }

        /// <summary>
        /// The <see cref="Handler"/> scope.
        /// </summary>
        public string Scope
        {
            set { SetJSLiteral("scope", value); }
            get { return GetJSLiteral("scope"); }
        }

        /// <summary>
        /// Gets or sets the custom item properties.
        /// </summary>
        /// <value>
        /// The properties.
        /// </value>
        [HtmlAttributeNotBound]
        public ToolbarCustomItemPropertiesModel Properties
        {
            get { return GetModel<ToolbarCustomItemPropertiesModel>("props"); }
            set { SetModel<ToolbarCustomItemPropertiesModel>("props", value); }
        }
    }
}