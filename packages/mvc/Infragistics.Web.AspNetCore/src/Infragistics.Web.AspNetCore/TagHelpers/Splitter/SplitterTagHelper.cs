using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Splitter
{
    [HtmlTargetElement(Constants.SplitterTagHelper.ElementName)]
    [RestrictChildren(Constants.SplitterPanelSettingsTagHelper.ElementName)]
    public class SplitterTagHelper : SplitterModel
    {
        public SplitterTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _collapsed;

        /// <summary>
        /// Event which is raised after splitter panel is collapsed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
        /// Use ui.index to obtain the index of collapsed panel.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.SplitterTagHelper.CollapsedEventAttributeName)]
        public string Collapsed
        {
            get { return _collapsed; }
            set
            {
                _collapsed = value;
                ClientEvents.Add(SplitterClientEvents.Collapsed, _collapsed);
            }
        }

        private string _expanded;

        /// <summary>
        /// Event which is raised after splitter panel is expanded.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
        /// Use ui.index to obtain the index of expanded panel.<br></br>
		/// </summary>
        [HtmlAttributeName(Constants.SplitterTagHelper.ExpandedEventAttributeName)]
        public string Expanded
        {
            get { return _expanded; }
            set
            {
                _expanded = value;
                ClientEvents.Add(SplitterClientEvents.Expanded, _expanded);
            }
        }

        private string _resizeStarted;

        /// <summary>
        /// Event which is raised before splitter bar is moved.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.SplitterTagHelper.ResizeStartedEventAttributeName)]
        public string ResizeStarted
        {
            get { return _resizeStarted; }
            set
            {
                _resizeStarted = value;
                ClientEvents.Add(SplitterClientEvents.ResizeStarted, _resizeStarted);
            }
        }

        private string _resizing;

        /// <summary>
        /// Event which is raised while splitter bar is moving.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
		/// </summary>
        [HtmlAttributeName(Constants.SplitterTagHelper.ResizingEventAttributeName)]
        public string Resizing
        {
            get { return _resizing; }
            set
            {
                _resizing = value;
                ClientEvents.Add(SplitterClientEvents.Resizing, _resizing);
            }
        }

        private string _resizeEnded;

        /// <summary>
        /// Event which is raised after splitter bar is moved.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to obtain reference to igSplitter.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.SplitterTagHelper.ResizingEventAttributeName)]
        public string ResizeEnded
        {
            get { return _resizeEnded; }
            set
            {
                _resizeEnded = value;
                ClientEvents.Add(SplitterClientEvents.ResizeEnded, _resizeEnded);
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
            context.Items.Add<SplitterTagHelper>(this);
            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new SplitterRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
