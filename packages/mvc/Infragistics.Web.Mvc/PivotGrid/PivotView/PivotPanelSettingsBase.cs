using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the settings for the pivot panels inside the PivotView.
    /// </summary>
    public abstract class PivotPanelSettingsBase : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public PivotPanelSettingsBase()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets a value indicating whether the panel is resizable.
        /// </summary>
        public bool? Resizable
        {
            get { return GetBool("resizable"); }
            set { SetBool("resizable", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the panel is collapsible.
        /// </summary>
        public bool? Collapsible
        {
            get { return GetBool("collapsible"); }
            set { SetBool("collapsible", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the panel is collapsed.
        /// </summary>
        public bool? Collapsed
        {
            get { return GetBool("collapsed"); }
            set { SetBool("collapsed", value); }
        }

        /// <summary>
        /// Gets or sets the size of the panel.
        /// </summary>
        public string Size
        {
            get { return GetString("size"); }
            set { SetString("size", value); }
        }
        #endregion //Public Properties
    }
}