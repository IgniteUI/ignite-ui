using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    public partial class LinearGaugeModel :
#if MOBILE
		MobileModelWidgetBase
#else
        ModelWidgetBase
#endif
    {
        #region Constructors
        public LinearGaugeModel()
        {
            
        }

        public LinearGaugeModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
            
        }
        #endregion

        /// <summary>
        /// Gets or sets the template to use for the needle tooltip, if using jQuery templating.
        /// </summary>
        public string NeedleToolTipTemplate
        {
            get
            {
                return GetString("needleToolTipTemplate");
            }
            set
            {
                SetString("needleToolTipTemplate", value);
            }
        }

        /// <summary>
        /// Gets or sets the list of the linear gauge range brushes
        /// </summary>
        public List<string> RangeBrushes
        {
            get { return GetIEnumerable<List<string>>("rangeBrushes"); }
            set { SetIEnumerable("rangeBrushes", value); }
        }

        /// <summary>
        /// Gets or sets the list of the linear gauge range oulines
        /// </summary>
        public List<string> RangeOutlines
        {
            get { return GetIEnumerable<List<string>>("rangeOutlines"); }
            set { SetIEnumerable("rangeOutlines", value); }
        }

        /// <summary>
        /// Gets or sets the list of the linear gauge ranges
        /// </summary>
        public List<LinearGraphRangeModel> Ranges
        {
            get { return GetIEnumerable<List<LinearGraphRangeModel>>("ranges"); }
            set { SetIEnumerable("ranges", value); }
        }

        /// <summary>
        /// Gets or sets the template to use for the ranges tooltip, if using jQuery templating.
        /// </summary>
        public string RangeToolTipTemplate
        {
            get
            {
                return GetString("rangeToolTipTemplate");
            }
            set
            {
                SetString("rangeToolTipTemplate", value);
            }
        }

#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the igBulletGraph container.
        /// </summary>
        public string ID
        {
            get;
            set;
        }
#endif

        /// <summary>
        /// Gets or sets the width of the igBulletGraph container.
        /// </summary>
        public string Width
        {
            get
            {
                return GetString("width");
            }
            set
            {
                SetString("width", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of the igBulletGraph container.
        /// </summary>
        public string Height
        {
            get
            {
                return GetString("height");
            }
            set
            {
                SetString("height", value);
            }
        }

        /// <summary>
        /// Sets custom attributes of the div on which the linear gauge widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

#if MOBILE
		/// <summary>
		/// Gets or sets the theme to use for the linear gauge
		/// </summary>
		public string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}
#endif
    }
}
