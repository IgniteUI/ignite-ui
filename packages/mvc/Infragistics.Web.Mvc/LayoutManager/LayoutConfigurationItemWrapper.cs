using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem"/> widget
    /// </summary>
    public class LayoutConfigurationItemWrapper
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="LayoutConfigurationItemWrapper"/> class.
        /// </summary>
        /// <param name="model">The model.</param>
        public LayoutConfigurationItemWrapper(LayoutConfigurationItem model)
        {
            this.Model = model;
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the model.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        private LayoutConfigurationItem Model { get; set; }

        #endregion

        #region Setters

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem.RowSpan"/>
        /// </summary>
        /// <param name="rowSpan">The row span.</param>
        /// <returns>self</returns>
        public LayoutConfigurationItemWrapper RowSpan(int? rowSpan)
        {
            this.Model.RowSpan = rowSpan;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem.ColSpan"/>
        /// </summary>
        /// <param name="colSpan">The col span.</param>
        /// <returns>self</returns>
        public LayoutConfigurationItemWrapper ColSpan(int? colSpan)
        {
            this.Model.ColSpan = colSpan;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem.ColIndex"/>
        /// </summary>
        /// <param name="colIndex">Index of the col.</param>
        /// <returns>self</returns>
        public LayoutConfigurationItemWrapper ColIndex(int? colIndex)
        {
            this.Model.ColIndex = colIndex;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem.RowIndex"/>
        /// </summary>
        /// <param name="rowIndex">Index of the row.</param>
        /// <returns>self</returns>
        public LayoutConfigurationItemWrapper RowIndex(int? rowIndex)
        {
            this.Model.RowIndex = rowIndex;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem.Width"/>
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public LayoutConfigurationItemWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.LayoutConfigurationItem.Height"/>
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public LayoutConfigurationItemWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        #endregion
    }
}