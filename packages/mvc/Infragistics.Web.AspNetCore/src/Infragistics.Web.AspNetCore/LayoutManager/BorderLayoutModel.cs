using System;
using System.Collections.Generic;
using System.Linq;

using System.Collections;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model describing the border layout mode of the igLayoutManager
    /// </summary>
    public class BorderLayoutModel : ModelBase
    {
        #region Properties

        /// <summary>
        /// Gets or sets whether the header region in the border layout will be hidden or shown.
        /// </summary>
        /// <value>
        /// Show header?
        /// </value>
        public bool? ShowHeader
        {
            get
            {
                return GetBool("showHeader");
            }
            set
            {
                SetBool("showHeader", value);
            }
        }

        /// <summary>
        /// Gets or sets whether the footer region in the border layout will be hidden or shown.
        /// </summary>
        /// <value>
        /// Show footer?
        /// </value>
        public bool? ShowFooter
        {
            get
            {
                return GetBool("showFooter");
            }
            set
            {
                SetBool("showFooter", value);
            }
        }

        /// <summary>
        /// Gets or sets whether the left region in the border layout will be hidden or shown.
        /// </summary>
        /// <value>
        /// Show left?
        /// </value>
        public bool? ShowLeft
        {
            get
            {
                return GetBool("showLeft");
            }
            set
            {
                SetBool("showLeft", value);
            }
        }

        /// <summary>
        /// Gets or sets whether the right region in the border layout will be hidden or shown.
        /// </summary>
        /// <value>
        /// Show right?
        /// </value>
        public bool? ShowRight
        {
            get
            {
                return GetBool("showRight");
            }
            set
            {
                SetBool("showRight", value);
            }
        }

        /// <summary>
        /// Gets or sets the width of the left region, either in px or percentages.
        /// </summary>
        /// <value>
        /// The width of the left region.
        /// </value>
        public string LeftWidth
        {
            get
            {
                return GetString("leftWidth");
            }
            set
            {
                SetString("leftWidth", value);
            }
        }

        /// <summary>
        /// Gets or sets the width of the right region, either in px or percentages.
        /// </summary>
        /// <value>
        /// The width of the right region.
        /// </value>
        public string RightWidth
        {
            get
            {
                return GetString("rightWidth");
            }
            set
            {
                SetString("rightWidth", value);
            }
        }

        #endregion
    }
}