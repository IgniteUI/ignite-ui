#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.Framework;

#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ZoombarModel
	/// <summary>
	/// Model containing the options for the igZoombar widget
	/// </summary>
#if DNX4
    [Serializable]
#endif
	public class ZoombarModel : LocalizationBaseModel
    {
        #region Contructors
        /// <summary>
        /// Initializes a new instance of the igZoombar Model class.
        /// </summary>
        public ZoombarModel()
        {

        }

        public ZoombarModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion Contructors

        #region Properties
        /// <summary>
        /// Sets the ID of the Zoombar element
        /// </summary>
        public string ID { get; set; }
        /// <summary>
        /// Specifies the Type of widget the Zoombar is attached to
        /// </summary>
        public ZoomableWidgetType? Type
        {
            get { return GetStringEnum<ZoomableWidgetType>("type"); }
            set { SetStringEnum("type", value); }
        }
        /// <summary>
        /// The ID of the element on which the widget the Zoombar is attached to is initialized
        /// </summary>
        public string Target
        {
            get { return GetString("target"); }
            set { SetString("target", value); }
        }
        /// <summary>
        /// Specifies how the target widget's clone is rendered inside the Zoombar 
        /// </summary>
        public object Clone
        {
            get
            {
                if (Clone is ZoombarCloneConfig)
                    return GetStringEnum<ZoombarCloneConfig>("clone");
                if (Clone is DataChartModel)
                    return GetModel<DataChartModel>("clone");
                return null;
            }
            set
            {
                if (value is ZoombarCloneConfig)
                    SetStringEnum<ZoombarCloneConfig>("clone", (ZoombarCloneConfig)value);
                if (value is DataChartModel)
                    SetModel<DataChartModel>("clone", (DataChartModel)value);
            }
        }
        /// <summary>
        /// Gets/sets the Width of the Zoombar 
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }
        /// <summary>
        /// Gets/sets the Height of the Zoombar 
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }
        /// <summary>
        /// Specifies when the zoom effect is applied
        /// </summary>
        public ZoomActionType? ZoomAction
        {
            get { return GetStringEnum<ZoomActionType>("zoomAction"); }
            set { SetStringEnum("zoomAction", value); }
        }
        /// <summary>
        /// Specifies the default zoom in percentages 
        /// </summary>
        [HtmlAttributeNotBound]
        public ZoomWindow DefaultZoomWindow
        {
            get { return GetModel<ZoomWindow>("defaultZoomWindow"); }
            set { SetModel<ZoomWindow>("defaultZoomWindow", value); }
        }
        /// <summary>
        /// Specifies the distance (in percentages) the zoom window moves when the 
        /// left or right scroll bar buttons are clicked 
        /// </summary>
        public int? ZoomWindowMoveDistance
        {
            get { return GetInt("zoomWindowMoveDistance"); }
            set { SetInt("zoomWindowMoveDistance", value); }
        }
        /// <summary>
        /// The minimal width the zoombar can have in percentages 
        /// </summary>
        public int? ZoomWindowMinWidth
        {
            get { return GetInt("zoomWindowMinWidth"); }
            set { SetInt("zoomWindowMinWidth", value); }
        }
        /// <summary>
        /// Specifies the animation duration (in milliseconds) when hover 
        /// style is applied or removed from elements
        /// </summary>
        public int? HoverStyleAnimationDuration
        {
            get { return GetInt("hoverStyleAnimationDuration"); }
            set { SetInt("hoverStyleAnimationDuration", value); }
        }
        /// <summary>
        /// Specifies the pan duration (in milliseconds) when the window 
        /// changes position. Set to 0 for snap.
        /// </summary>
        public int? WindowPanDuration
        {
            get { return GetInt("windowPanDuration"); }
            set { SetInt("windowPanDuration", value); }
        }
        /// <summary>
        /// Initial tabIndex for the Zoombar container elements
        /// </summary>
        public int? TabIndex
        {
            get { return GetInt("tabIndex"); }
            set { SetInt("tabIndex", value); }
        }
        /// <summary>
        /// Sets custom attributes of the container on which the Zoombar widget will be instantiated.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }
        #endregion Properties
    }
    #endregion ZoombarModel
}