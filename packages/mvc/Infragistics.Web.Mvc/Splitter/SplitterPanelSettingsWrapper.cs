using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="SplitterPanelSettings"/> model.
    /// </summary>
    public class SplitterPanelSettingsWrapper
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="SplitterPanelSettingsWrapper"/> class.
        /// </summary>
        /// <param name="model">The panel settings model.</param>
        public SplitterPanelSettingsWrapper(SplitterPanelSettings model)
        {
            this.Model = model;
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the panel settings model.
        /// </summary>
        /// <value>
        /// The panel settings model.
        /// </value>
        public SplitterPanelSettings Model { get; set; }

        #endregion

        #region Setters (for chaining)
        /// <summary>
        /// Sets the panel settings model <see cref="SplitterPanelSettings.Max"/>.
        /// </summary>
        /// <param name="max">The max.</param>
        /// <returns>self</returns>
        public SplitterPanelSettingsWrapper Max(string max)
        {
            this.Model.Max = max;
            return this;
        }

        /// <summary>
        /// Sets the panel settings model <see cref="SplitterPanelSettings.Min"/>.
        /// </summary>
        /// <param name="min">The min.</param>
        /// <returns>self</returns>
        public SplitterPanelSettingsWrapper Min(string min)
        {
            this.Model.Min = min;
            return this;
        }


        /// <summary>
        /// Sets the panel settings model <see cref="SplitterPanelSettings.Size"/>.
        /// </summary>
        /// <param name="size">The size.</param>
        /// <returns>self</returns>
        public SplitterPanelSettingsWrapper Size(string size)
        {
            this.Model.Size = size;
            return this;
        }

        /// <summary>
        /// Sets the panel settings model <see cref="SplitterPanelSettings.Collapsible"/>.
        /// </summary>
        /// <param name="collapsible">The collapsible.</param>
        /// <returns>self</returns>
        public SplitterPanelSettingsWrapper Collapsible(bool? collapsible)
        {
            this.Model.Collapsible = collapsible;
            return this;
        }

        /// <summary>
        /// Sets the panel settings model <see cref="SplitterPanelSettings.Resizable"/>.
        /// </summary>
        /// <param name="resizable">The resizable.</param>
        /// <returns>self</returns>
        public SplitterPanelSettingsWrapper Resizable(bool? resizable)
        {
            this.Model.Resizable = resizable;
            return this;
        }

        /// <summary>
        /// Sets the panel settings model <see cref="SplitterPanelSettings.Collapsed"/>.
        /// </summary>
        /// <param name="collapsed">The collapsed.</param>
        /// <returns>self</returns>
        public SplitterPanelSettingsWrapper Collapsed(bool? collapsed)
        {
            this.Model.Collapsed = collapsed;
            return this;
        }

        #endregion
    }
}