using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the igTree widget
    /// </summary>
    public class SplitterModel : LocalizationBaseModel
    {
        #region Contructors

        /// <summary>
        /// Initializes a new instance of the igSplitter Model class.
        /// </summary>
        public SplitterModel()
        {

        }

        /// <summary>
        /// Constructor for injecting htmlHelper in TagHelper
        /// </summary>
        /// <param name="htmlHelper"></param>
        public SplitterModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the ID of the igTree container.
        /// </summary>
        /// <value>The ID.</value>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes of the container on which the Tree widget will be instantiated.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Gets or sets the width of the igTree container.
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
        /// Gets or sets the height of the igTree container.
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
        /// Gets or sets the orientation for the igSplitter.
        /// </summary>
        /// <value>The orientation mode [vertical/horizontal].</value>
        public SplitterOrientation? Orientation
        {
            get
            {
                return GetStringEnum<SplitterOrientation>("orientation");
            }
            set
            {
                SetStringEnum("orientation", value);
            }
        }

        /// <summary>
        /// Set an array of bookmarks that will be displayed in the video player control.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<SplitterPanelSettings> SplitterPanelSettings
        {
            get { return GetIEnumerable<List<SplitterPanelSettings>>("panels"); }
            set { SetIEnumerable("panels", value); }
        }

        #endregion
    }
}