using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// 
    /// </summary>
    public class ToolbarCustomItemPropertiesModel : ModelBase
    {
        Dictionary<string, ToolbarCustomItemPropertyModel> properties = new Dictionary<string, ToolbarCustomItemPropertyModel>();
        /// <summary>
        /// Gets or sets the <see cref="ToolbarCustomItemPropertyModel"/> with the specified name.
        /// </summary>
        public ToolbarCustomItemPropertyModel this[string name]
        {
            get
            {
                if (properties.ContainsKey(name))
                {
                    return properties[name];
                }
                return null;
            }
            set
            {
                properties.Add(name, value);
                this.SetModel<ToolbarCustomItemPropertyModel>(name, value);

            }
        }
    }

    /// <summary>
    /// 
    /// </summary>
    public class ToolbarCustomItemPropertyModel : ModelBase
    {
        /// <summary>
        /// Gets or sets the value.
        /// </summary>
        /// <value>
        /// The value.
        /// </value>
        public string Value
        {
            set { SetString("value", value); }
            get { return GetString("value"); }
        }

        /// <summary>
        /// Gets or sets the action.
        /// </summary>
        /// <value>
        /// The action.
        /// </value>
        public string Action
        {
            set { SetString("action", value); }
            get { return GetString("action"); }
        }
    }
}