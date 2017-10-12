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
    public partial class RadialGaugeModel :
#if MOBILE
		MobileModelWidgetBase
#else
        ModelWidgetBase
#endif
    {
        #region Constructors
        /// <summary>
        /// 
        /// </summary>
        public RadialGaugeModel()
        {

        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="htmlHelper"></param>
        public RadialGaugeModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion

        /// <summary>
        /// Gets or sets the list of the gauge ranges
        /// </summary>
        [HtmlAttributeNotBound]
        public List<RangeModel> Ranges
        {
            get { return GetIEnumerable<List<RangeModel>>("ranges"); }
            set { SetIEnumerable("ranges", value); }
        }

        /// <summary>
        /// Gets or sets the list of the gauge range brushes
        /// </summary>
        public List<string> RangeBrushes
        {
            get { return GetIEnumerable<List<string>>("rangeBrushes"); }
            set { SetIEnumerable("rangeBrushes", value); }
        }

        /// <summary>
        /// Gets or sets the list of the gauge range oulines
        /// </summary>
        public List<string> RangeOutlines
        {
            get { return GetIEnumerable<List<string>>("rangeOutlines"); }
            set { SetIEnumerable("rangeOutlines", value); }
        }

#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the igRadialGauge container.
        /// </summary>
        public string ID
        {
            get;
            set;
        }
#endif

        /// <summary>
        /// Gets or sets the width of the igRadialGauge container.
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
        /// Gets or sets the height of the igRadialGauge container.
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
        /// Sets custom attributes of the div on which the gauge widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

#if MOBILE
		/// <summary>
		/// Gets or sets the theme to use for the gauge
		/// </summary>
		public string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}
#endif
    }
}
