using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.TileManager
{
    [HtmlTargetElement(Constants.TileManagerTagHelper.ElementName)]
    [RestrictChildren(Constants.LayoutConfigurationItemsTagHelper.ElementName,
        Constants.MaximizedStateTagHelper.ElementName,
        Constants.MinimizedStateTagHelper.ElementName)]
    public class TileManagerTagHelper : TileManagerModel
    {
        public TileManagerTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _dataBinding;

        /// <summary>
        /// Event fired prior to databinding.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.DataBindingEventAttributeName)]
        public string DataBinding
        {
            get { return _dataBinding; }
            set
            {
                _dataBinding = value;
                ClientEvents.Add(TileManagerClientEvents.DataBinding, _dataBinding);
            }
        }

        private string _rendering;

        /// <summary>
        /// Event fired prior to starting the rendering of the widget, item descriptions should be present at this point if they are not provided by the user but are generated internally.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get { return _rendering; }
            set
            {
                _rendering = value;
                ClientEvents.Add(TileManagerClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event fired after the widget has built and attach all the DOM it is rendering.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get { return _rendered; }
            set
            {
                _rendered = value;
                ClientEvents.Add(TileManagerClientEvents.Rendered, _rendered);
            }
        }

        private string _tileFocusing;

        /// <summary>
        /// Event fired prior to a tile move from normal to focused state.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.TileFocusingEventAttributeName)]
        public string TileFocising
        {
            get { return _tileFocusing; }
            set
            {
                _tileFocusing = value;
                ClientEvents.Add(TileManagerClientEvents.TileFocusing, _tileFocusing);
            }
        }

        private string _tileFocused;

        /// <summary>
        /// Event fired after focusing animation has completed.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.TileFocusedEventAttributeName)]
        public string TileFocused
        {
            get { return _tileFocused; }
            set
            {
                _tileFocused = value;
                ClientEvents.Add(TileManagerClientEvents.TileFocused, _tileFocused);
            }
        }


        private string _tilesRestoring;

        /// <summary>
        /// Event fired prior to moving all tiles back to their original state.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.TilesRestoringEventAttributeName)]
        public string TilesRestoring
        {
            get { return _tilesRestoring; }
            set
            {
                _tilesRestoring = value;
                ClientEvents.Add(TileManagerClientEvents.TilesRestoring, _tilesRestoring);
            }
        }

        private string _tileMinimizing;

        /// <summary>
        /// Event fired prior to a tile being minimized.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.TileMinimizingEventAttributeName)]
        public string TileMinimizing
        {
            get { return _tileMinimizing; }
            set
            {
                _tileMinimizing = value;
                ClientEvents.Add(TileManagerClientEvents.TileMinimizing, _tileMinimizing);
            }
        }

        private string _tileMaximizing;

        /// <summary>
        /// Event fired prior to a tile expanding from a minimized state.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.TileMaximizingEventAttributeName)]
        public string TileMaximizing
        {
            get { return _tileMaximizing; }
            set
            {
                _tileMaximizing = value;
                ClientEvents.Add(TileManagerClientEvents.TileMinimizing, _tileMaximizing);
            }
        }

        private string _tileMaximized;

        /// <summary>
        /// Event fired after a tile has been expanded from a minimized state.
        /// </summary>
        [HtmlAttributeName(Constants.TileManagerTagHelper.TileMaximizedEventAttributeName)]
        public string TileMinimized
        {
            get { return _tileMaximized; }
            set
            {
                _tileMaximized = value;
                ClientEvents.Add(TileManagerClientEvents.TileMinimized, _tileMaximized);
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
            context.Items.Add<TileManagerTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new TileManagerRenderer(this.HtmlHelper, this);
            this.DataBind();

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
