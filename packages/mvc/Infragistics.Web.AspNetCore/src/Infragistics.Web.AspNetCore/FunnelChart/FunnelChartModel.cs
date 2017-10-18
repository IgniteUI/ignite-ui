#region using
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;

#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the igFunnelChart widget
    /// </summary>
    public partial class FunnelChartModel : ChartModelBase
    {
        #region Contructors
        /// <summary>
        /// Initializes a new instance of the igFunnelChart Model class.
        /// </summary>
        public FunnelChartModel()
        {
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="htmlHelper"></param>
        public FunnelChartModel(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
            
        }
        #endregion

        #region Properties
        /// <summary>
        /// Gets or sets values for upper and lower bezier points. That option has effect only when useBezierCurve is enabled.<br></br>
        /// Value should provide 4 numeric values in range from 0 to 1 separated by space character.
        /// The first number defines upper-x position, second: upper-y, third: lower-x, fourth: lower-y.<br></br>
        /// Internal default is "0.5 0 0.5 1".<br></br>
        /// Example: bezierPoints: "0.4 0.1 0.6 1"
        /// </summary>
        public string BezierPoints
        {
            get
            {
                return GetString("bezierPoints");
            }
            set
            {
                SetString("bezierPoints", value);
            }
        }

        /// <summary>
        /// Gets or sets style which is applied to selected slices.<br></br>
        /// Note: the Thickness member of ShapeStyleModel is not supported. Please use OutlineThickness.
        /// </summary>
        [HtmlAttributeNotBound]
        public ShapeStyleModel SelectedSliceStyle
        {
            get
            {
                return GetValueModel<ShapeStyleModel>("selectedSliceStyle");
            }
            set
            {
                SetModel("selectedSliceStyle", value);
            }
        }

        /// <summary>
        /// Gets or sets style which is applied to unselected slices.<br></br>
        /// Note: the Thickness member of ShapeStyleModel is not supported. Please use OutlineThickness.
        /// </summary>
        [HtmlAttributeNotBound]
        public ShapeStyleModel UnselectedSliceStyle
        {
            get
            {
                return GetValueModel<ShapeStyleModel>("unselectedSliceStyle");
            }
            set
            {
                SetModel("unselectedSliceStyle", value);
            }
        }

        /// <summary>
        /// Gets sets the chart legend
        /// </summary>
        [HtmlAttributeNotBound]
        public LegendModel Legend
        {
            get { return GetModel<LegendModel>("legend"); }
            set
            {
                if (value != null)
                    value.renderEmpty = true;
                SetModel("legend", value);
            }
        }

        /// <summary>
        /// Gets sets javascript function which formats inner labels.<br></br>
        /// Function should return string and it takes 3 parameters: 1st-value of item to format, 2nd-index of item within data, 3rd-reference to igFunnelChart.<br></br>
        /// Example:<br></br>
        /// "function(val, i, chart) { return 'Value=' + chart.getDataItem(i).Value; }"
        /// </summary>
        public string FormatInnerLabel
        {
            get { return this.GetJSLiteral("formatInnerLabel"); }
            set { this.SetJSLiteral("formatInnerLabel", value); }
        }

        /// <summary>
        /// Gets sets javascript function which formats outer labels.<br></br>
        /// Function should return string and it takes 3 parameters: 1st-value of item to format, 2nd-index of item within data, 3rd-reference to igFunnelChart.<br></br>
        /// Example:<br></br>
        /// "function(val, i, chart) { return '$' + val + ', ID=' + chart.getDataItem(i).ID; }"
        /// </summary>
        public string FormatOuterLabel
        {
            get { return this.GetJSLiteral("formatOuterLabel"); }
            set { this.SetJSLiteral("formatOuterLabel", value); }
        }

        /// <summary>
        /// Gets sets colors which are used to paint slices. Item in array should represent a valid html-color. For example, "red", "#f0f022", etc.
        /// </summary>
        [Obsolete("This property is being removed to normalize with the other MVC wrappers that take brush collections")]
        public string[] Brushes
        {
            get { return this.ToArrayFromStr(this.GetJSLiteral("brushes")); }
            set { this.SetJSLiteral("brushes", this.ToStrFromArray(value)); }
        }

        /// <summary>
        /// Gets sets colors which are used to paint outlines of slices. Item in array should represent a valid html-color. For example, "red", "#f0f022", etc.
        /// </summary>
        [Obsolete("This property is being removed to normalize with the other MVC wrappers that take brush collections")]
        public string[] Outlines
        {
            get { return this.ToArrayFromStr(this.GetJSLiteral("outlines")); }
            set { this.SetJSLiteral("outlines", this.ToStrFromArray(value)); }
        }

        ///<summary>
        ///the chart brushes
        ///</summary>
        public List<string> BrushesList
        {
            get { return GetIEnumerable<List<string>>("brushes"); }
            set { SetIEnumerable<List<string>>("brushes", value); }
        }

        ///<summary>
        ///the chart outlines
        ///</summary>
        public List<string> OutlinesList
        {
            get { return GetIEnumerable<List<string>>("outlines"); }
            set { SetIEnumerable<List<string>>("outlines", value); }
        }
        #endregion

        #region ToStrFromArray, ToArrayFromStr
        private string ToStrFromArray(string[] val)
        {
            int i = -1, len = val == null ? 0 : val.Length;
            string v = len < 1 ? null : "[";
            while (++i < len)
            {
                if (i > 0)
                    v += ",";
                v += "\"" + val[i] + "\"";
            }
            if (len > 0)
                v += "]";
            return v;
        }
        private string[] ToArrayFromStr(string v)
        {
            if (!string.IsNullOrEmpty(v))
                v = v.Replace("null", "").Replace("[", "").Replace("]", "").Replace("\"", "");
            return string.IsNullOrEmpty(v) ? null : v.Split(',');
        }
        #endregion

        #region GetDataMemberPaths
        /// <summary>
        /// Gets list which contains ValueMemberPath, InnerLabelMemberPath and OuterLabelMemberPath if those properties are defined.
        /// </summary>
        /// <returns></returns>
        protected override List<string> GetDataMemberPaths()
        {
            List<string> memberPaths = base.GetDataMemberPaths();
            string s;
            if (!string.IsNullOrEmpty(s = this.ValueMemberPath))
                memberPaths.Add(s);
            if (!string.IsNullOrEmpty(s = this.InnerLabelMemberPath))
                memberPaths.Add(s);
            if (!string.IsNullOrEmpty(s = this.OuterLabelMemberPath))
                memberPaths.Add(s);
            return memberPaths;
        }
        #endregion
    }
}