using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Zoombar
{
    [HtmlTargetElement(Constants.ZoombarTagHelper.ElementName)]
    [RestrictChildren(Constants.ZoomWindowTagHelper.ElementName)]
    public class ZoombarTagHelper : ZoombarModel
    {
        public ZoombarTagHelper(IHtmlHelper hmtlHelper) :
            base(hmtlHelper)
        {
        }

        private string _zoomChanging;

        /// <summary>
        /// Event fired before a zoom action is applied.
        /// Function takes arguments evt and ui.
        /// Use ui.previousZoom.left to get the previous zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.previousZoom.width to get the previous zoom window width as a fraction of the absolute width of the target.
        /// Use ui.newZoom.left to get the new zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.newZoom.width to get the new zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.ZoomChangingEventAttributeName)]
        public string ZoomChanging
        {
            get
            {
                return _zoomChanging;
            }
            set
            {
                _zoomChanging = value;
                ClientEvents.Add(ZoombarClientEvents.ZoomChanging, _zoomChanging);
            }
        }

        private string _zoomChanged;

        /// <summary>
        /// Event fired after a zoom action is applied.
        /// Function takes arguments evt and ui.
        /// Use ui.previousZoom.left to get the previous zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.previousZoom.width to get the previous zoom window width as a fraction of the absolute width of the target.
        /// Use ui.newZoom.left to get the new zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.newZoom.width to get the new zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.ZoomChangedEventAttributeName)]
        public string ZoomChanged
        {
            get
            {
                return _zoomChanged;
            }
            set
            {
                _zoomChanged = value;
                ClientEvents.Add(ZoombarClientEvents.ZoomChanged, _zoomChanged);
            }
        }

        private string _windowDragStarting;

        /// <summary>
        /// Event fired when the user attempts to drag the zoom window.
        /// Function takes arguments evt and ui.
        /// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.WindowDragStartingEventAttributeName)]
        public string WindowDragStarting
        {
            get
            {
                return _windowDragStarting;
            }
            set
            {
                _windowDragStarting = value;
                ClientEvents.Add(ZoombarClientEvents.WindowDragStarting, _windowDragStarting);
            }
        }

        private string _windowDragStarted;

        /// <summary>
        /// Event fired when the user starts dragging the zoom window.
        /// Function takes arguments evt and ui.
        /// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.WindowDragStartedEventAttributeName)]
        public string WindowDragStarted
        {
            get
            {
                return _windowDragStarted;
            }
            set
            {
                _windowDragStarted = value;
                ClientEvents.Add(ZoombarClientEvents.WindowDragStarted, _windowDragStarted);
            }
        }

        private string _windowDragging;

        /// <summary>
        /// Event fired when the user drags the zoom window.
        /// Function takes arguments evt and ui.
        /// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.WindowDraggingEventAttributeName)]
        public string WindowDragging
        {
            get
            {
                return _windowDragging;
            }
            set
            {
                _windowDragging = value;
                ClientEvents.Add(ZoombarClientEvents.WindowDragging, _windowDragging);
            }
        }

        private string _windowDragEnding;

        /// <summary>
        /// Event fired when the user attemtps to stop dragging the zoom window.
        /// Function takes arguments evt and ui.
        /// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.WindowDragEndingEventAttributeName)]
        public string WindowDragEnding
        {
            get
            {
                return _windowDragEnding;
            }
            set
            {
                _windowDragEnding = value;
                ClientEvents.Add(ZoombarClientEvents.WindowDragEnding, _windowDragEnding);
            }
        }

        private string _windowDragEnded;

        /// <summary>
        /// Event fired when the user stops dragging the zoom window.
        /// Function takes arguments evt and ui.
        /// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.WindowDragEndedEventAttributeName)]
        public string WindowDragEnded
        {
            get
            {
                return _windowDragEnded;
            }
            set
            {
                _windowDragEnded = value;
                ClientEvents.Add(ZoombarClientEvents.WindowDragEnded, _windowDragEnded);
            }
        }

        private string _windowResizing;

        /// <summary>
        /// Event fired when the user resizes the zoom window with the window's handles.
        /// Function takes arguments evt and ui.
        /// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.WindowResizingEventAttributeName)]
        public string WindowResizing
        {
            get
            {
                return _windowResizing;
            }
            set
            {
                _windowResizing = value;
                ClientEvents.Add(ZoombarClientEvents.WindowResizing, _windowResizing);
            }
        }

        private string _windowResized;

        /// <summary>
        /// Event fired after the user resizes the zoom window with the window's handles.
        /// Function takes arguments evt and ui.
        /// Use ui.zoomWindow.left to get the current zoom window left position as a fraction of the absolute width of the target.
        /// Use ui.zoomWindow.width to get the current zoom window width as a fraction of the absolute width of the target.
        /// Use ui.owner to get reference to igZoombar.
        /// </summary>
        [HtmlAttributeName(Constants.ZoombarTagHelper.WindowResizedEventAttributeName)]
        public string WindowResized
        {
            get
            {
                return _windowResized;
            }
            set
            {
                _windowResized = value;
                ClientEvents.Add(ZoombarClientEvents.WindowResized, _windowResized);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();

            context.Items.Add<ZoombarTagHelper>(this);

            await output.GetChildContentAsync();
                
                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new ZoombarRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
