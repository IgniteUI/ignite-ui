using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="Infragistics.Web.Mvc.LayoutConfiguration"/>
    /// </summary>
    public class LayoutConfigurationWrapper
    {
        #region Properties

        /// <summary>
        /// Gets or sets the <see cref="LayoutConfiguration"/>.
        /// </summary>
        /// <value>
        /// The layout configuration model.
        /// </value>
        public LayoutConfiguration Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="LayoutConfigurationWrapper"/> class.
        /// </summary>
        /// <param name="model">The model.</param>
        public LayoutConfigurationWrapper(LayoutConfiguration model)
        {
            this.Model = model;
        }

        #endregion

        #region Setters

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutConfiguration.LayoutMode"/>
        /// </summary>
        /// <param name="layoutMode">The layout mode.</param>
        /// <returns>self</returns>
        public LayoutConfigurationWrapper LayoutMode(string layoutMode)
        {
            this.Model.LayoutMode = layoutMode;
            return this;
        }

        /// <summary>
        /// Creates a builder for <see cref="Infragistics.Web.Mvc.LayoutConfiguration.Items"/>
        /// </summary>
        /// <param name="builderAction">The builder action.</param>
        /// <returns></returns>
        public LayoutConfigurationWrapper Items(Action<LayoutConfigurationItemBuilder> builderAction)
        {
            this.Model.Items.Clear();
            LayoutConfigurationItemBuilder builder = new LayoutConfigurationItemBuilder(this.Model.Items);
            builderAction(builder);
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel"/>
        /// </summary>
        /// <param name="gridLayout">The grid layout.</param>
        /// <returns></returns>
        public LayoutConfigurationWrapper GridLayout(Action<GridLayoutWrapper> gridLayout)
        {
            GridLayoutWrapper wrapper = new GridLayoutWrapper(this.Model.GridLayout);
            gridLayout(wrapper);
            return this;
        }

        #endregion
    }
}