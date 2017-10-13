using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the igSparkline widget
    /// </summary>
    public partial class SparklineModel : ChartModelBase
    {
        #region Contructors
        /// <summary>
        /// Initializes a new instance of the igSparkline Model class.
        /// </summary>
        public SparklineModel()
        {
        }

        public SparklineModel(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }
        #endregion

        #region Properties
        /// <summary>
        /// Sets or gets a function which takes an object that produces a formatted label for displaying in the chart.<br></br>
        /// Function should return string and it takes 1 parameter: original value of label.<br></br>
        /// Example:<br></br>
        /// "function(val) { return typeof val === 'number' &amp;&amp; val &lt; 0 ? '(' + (-val) + ')' : val; }"
        /// </summary>
        public string FormatLabel
        {
            get { return this.GetJSLiteral("formatLabel"); }
            set { this.SetJSLiteral("formatLabel", value); }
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
            if (!string.IsNullOrEmpty(this.ValueMemberPath))
                memberPaths.Add(this.ValueMemberPath);
            if (!string.IsNullOrEmpty(this.LabelMemberPath))
                memberPaths.Add(this.LabelMemberPath);
            return memberPaths;
        }
        #endregion
    }
}