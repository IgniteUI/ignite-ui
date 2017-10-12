using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.TagHelpers;

namespace Infragistics.Web.Mvc
{
    #region ResponsiveSetting
    /// <summary>
    /// Represents a responsive configuration with mode keys and their settings
    /// </summary>
    public class ResponsiveSetting : BaseTagHelper, IModel
    {
        private Dictionary<string, object> repository;

        #region Constructor
        /// <summary>
        /// Initializes a new ResponsiveSetting object
        /// </summary>
        public ResponsiveSetting()
        {
            this.repository = new Dictionary<string, object>();
        }
        #endregion //Constructor

        #region Public Methods
        /// <summary>
        /// Adds a new mode configuration for the specified key.
        /// </summary>
        /// <param name="key"></param>
        /// <param name="mode"></param>
        public void AddPredefinedMode(string key, string mode)
        {
            this.repository[key] = mode;
        }

        /// <summary>
        /// Adds a new model configuration for the specified key.
        /// </summary>
        /// <param name="key"></param>
        /// <param name="mode"></param>
        /// <returns></returns>
        public void AddExplicitMode(string key, ResponsiveMode mode)
        {
            this.repository[key] = mode;
        }

        /// <summary>
        /// Adds a row template for the specified mode
        /// </summary>
        /// <param name="key">The responsive mode to add row template for</param>
        /// <param name="template">The template to add</param>
        public void AddSingleColumnTemplate(string key, string template)
        {
            this.repository[key] = template;
        }

        /// <summary>
        /// Adds a new model configuration for the specified key.
        /// </summary>
        /// <param name="key"></param>
        /// <param name="conf"></param>
        /// <returns></returns>
        public void AddColumnModeConfiguration(string key, ResponsiveColumnConfiguration conf)
        {
            this.repository[key] = conf;
        }
        #endregion //Public Methods

        #region From IModel
        /// <summary>
        /// Serializes the object to JSON
        /// </summary>
        /// <returns></returns>
        public string ToJson()
        {
            StringBuilder builder = new StringBuilder();
            builder.Append("{ ");
            foreach (string key in this.repository.Keys)
            {
                if (this.repository[key] is string)
                    builder.AppendFormat("{0}: '{1}', ", key, this.repository[key]);
                else
                    builder.AppendFormat("{0}: {1}, ", key, (this.repository[key] as IModel).ToJson());
            }
            // remove the trailing ', '
            builder.Length -= 2;
            builder.Append("}");
            return builder.ToString();
        }
        #endregion //From IModel
    }
    #endregion //ResponsiveSetting
}
