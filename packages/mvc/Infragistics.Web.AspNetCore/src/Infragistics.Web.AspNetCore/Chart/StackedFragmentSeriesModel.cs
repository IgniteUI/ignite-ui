using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    ///<summary>
    ///class describing stacked fragmentseries object.
    ///</summary>
#if MOBILE
	public partial class StackedFragmentSeriesModel : MobileModelBase
#else
    public partial class StackedFragmentSeriesModel : ModelBase
#endif
    {
        /// <summary>
        /// Constructor for StackedFragmentSeriesModel
        /// </summary>
        public StackedFragmentSeriesModel()
        {
            SetString("type", "stackedFragment");
        }

        /// <summary>
        /// Gets or sets the show tooltip. 
        /// </summary>
        /// <value>The show tooltip boolean value.</value>
        public bool? ShowTooltip
        {
            get
            {
                return GetBool("showTooltip");
            }
            set
            {
                SetBool("showTooltip", value);
            }
        }

        /// <summary>
        /// Gets or sets the template to use for the tooltip, if using jQuery templating.
        /// </summary>
        public string TooltipTemplate
        {
            get
            {
                return GetString("tooltipTemplate");
            }
            set
            {
                SetString("tooltipTemplate", value);
            }
        }

        /// <summary>
        /// Gets or sets the series title.
        /// </summary>
        /// <value>The title text of the series.</value>
        public string Title
        {
            get
            {
                return GetString("title");
            }
            set
            {
                SetString("title", value);
            }
        }
    }
}
