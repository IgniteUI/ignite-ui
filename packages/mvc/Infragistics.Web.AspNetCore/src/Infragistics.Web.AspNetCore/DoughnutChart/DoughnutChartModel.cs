using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    ///<summary>
    ///class describing doughnut chart object.
    ///</summary>
#if MOBILE
	public partial class DoughnutChartModel : MobileModelWidgetBase
#else
    public partial class DoughnutChartModel : ModelWidgetBase
#endif
    {

        #region Constructors
        /// <summary>
        /// 
        /// </summary>
        public DoughnutChartModel()
        {

        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="htmlHelper"></param>
        public DoughnutChartModel(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {

        }
        #endregion
#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the igDataChart container.
        /// </summary>
        /// <value>The ID.</value>
        public string ID
        {
            get;
            set;
        }
#endif

        /// <summary>
        /// Gets or sets the width of the igDataChart container.
        /// </summary>
        /// <value>The width.</value>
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
        /// Gets or sets the height of the igDataChart container.
        /// </summary>
        /// <value>The height.</value>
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
        /// the chart series
        /// </summary>
        [HtmlAttributeNotBound]
        public List<RingSeriesBaseModel> Series
        {
            get { return GetIEnumerable<List<RingSeriesBaseModel>>("series"); }
            set { SetIEnumerable("series", value); }
        }

        /// <summary>
        /// Sets custom attributes of the div on which the map widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// 
        /// </summary>
        public void DataBind()
        {
            foreach (var series in Series)
            {
                series.DataBind();
            }
        }
    }
}
