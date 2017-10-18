using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model for the panel settings for the igSplitter.
    /// </summary>
    public class SplitterPanelSettings : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Initializes a new default instance of the <see cref="SplitterPanelSettings"/> class.
        /// </summary>
        public SplitterPanelSettings()
        {

        }

        #endregion

        #region Properties
        /// <summary>
        /// Gets or sets the max.
        /// </summary>
        /// <value>
        /// The max resize value for the panel.
        /// </value>
        public string Max
        {
            get
            {
                return GetString("max");
            }
            set
            {
                SetString("max", value);
            }
        }

        /// <summary>
        /// Gets or sets the min.
        /// </summary>
        /// <value>
        /// The min resize value for the panel.
        /// </value>
        public string Min
        {
            get
            {
                return GetString("min");
            }
            set
            {
                SetString("min", value);
            }
        }

        /// <summary>
        /// Gets or sets the size.
        /// </summary>
        /// <value>
        /// The size value for the panel.
        /// </value>
        public string Size
        {
            get
            {
                return GetString("size");
            }
            set
            {
                SetString("size", value);
            }
        }

        /// <summary>
        /// Gets or sets the collapsible option for the panel.
        /// </summary>
        /// <value>
        /// The collapsible option.
        /// </value>
        public bool? Collapsible
        {
            get
            {
                return GetBool("collapsible");
            }
            set
            {
                SetBool("collapsible", value);
            }
        }

        /// <summary>
        /// Gets or sets the resizable option for the panel.
        /// </summary>
        /// <value>
        /// The resizable option.
        /// </value>
        public bool? Resizable
        {
            get
            {
                return GetBool("resizable");
            }
            set
            {
                SetBool("resizable", value);
            }
        }

        /// <summary>
        /// Gets or sets the collapsed option for the panel.
        /// </summary>
        /// <value>
        /// The collapsed option.
        /// </value>
        public bool? Collapsed
        {
            get
            {
                return GetBool("collapsed");
            }
            set
            {
                SetBool("collapsed", value);
            }
        }

        #endregion
    }
}