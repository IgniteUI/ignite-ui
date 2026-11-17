using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Builder for the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem"/>
    /// </summary>
    public class LayoutConfigurationItemBuilder
    {
        #region Properties

        /// <summary>
        /// Gets or sets the model list.
        /// </summary>
        /// <value>
        /// The model list.
        /// </value>
        private List<LayoutConfigurationItem> ModelList { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="LayoutConfigurationItemBuilder"/> class.
        /// </summary>
        /// <param name="model">The model.</param>
        public LayoutConfigurationItemBuilder(List<LayoutConfigurationItem> model)
        {
            this.ModelList = model;
        }

        #endregion

        #region Setters

        /// <summary>
        /// Adds a new layout configuration item.
        /// </summary>
        /// <returns></returns>
        public LayoutConfigurationItemWrapper AddItem()
        {
            LayoutConfigurationItem item = new LayoutConfigurationItem();
            this.ModelList.Add(item);
            return new LayoutConfigurationItemWrapper(item);
        }

        #endregion
    }
}