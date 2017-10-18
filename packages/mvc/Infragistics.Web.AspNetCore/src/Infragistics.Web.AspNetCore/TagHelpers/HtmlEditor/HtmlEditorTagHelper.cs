using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.HtmlEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.ToolbarSettingsTagHelper.ElementName, 
        Constants.CustomToolbarsSettings.ElementName)]
    public class HtmlEditorTagHelper : HtmlEditorModel
    {
        public HtmlEditorTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }

        private string _rendering;

        /// <summary>
        /// Event fired before the html editor widget has been rendered.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get
            {
                return _rendering;
            }
            set
            {
                _rendering = value;
                ClientEvents.Add(HtmlEditorClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event fired after the whole html editor widget has been rendered.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get
            {
                return _rendered;
            }
            set
            {
                _rendered = value;
                ClientEvents.Add(HtmlEditorClientEvents.Rendered, _rendered);
            }
        }

        private string _actionExecuting;

        /// <summary>
        /// Event fired before a toolbar item is clicked.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.ActionExecutingEventAttributeName)]
        public string ActionExecuting
        {
            get
            {
                return _actionExecuting;
            }
            set
            {
                _actionExecuting = value;
                ClientEvents.Add(HtmlEditorClientEvents.ActionExecuting, _actionExecuting);
            }
        }

        private string _actionExecuted;

        /// <summary>
        /// Event fired after a toolbar item is clicked.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.ActionExecutedEventAttributeName)]
        public string ActionExecuted
        {
            get
            {
                return _actionExecuted;
            }
            set
            {
                _actionExecuted = value;
                ClientEvents.Add(HtmlEditorClientEvents.ActionExecuted, _actionExecuted);
            }
        }

        private string _toolbarCollapsing;

        /// <summary>
        /// Event fired before a toolbar is collapsed.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.ToolbarCollapsingEventAttributeName)]
        public string ToolbarCollapsing
        {
            get
            {
                return _toolbarCollapsing;
            }
            set
            {
                _toolbarCollapsing = value;
                ClientEvents.Add(HtmlEditorClientEvents.ToolbarCollapsing, _toolbarCollapsing);
            }
        }

        private string _toolbarCollapsed;

        /// <summary>
        /// Event fired after a toolbar is collapsed.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.ToolbarCollapsedEventAttributeName)]
        public string ToolbarCollapsed
        {
            get
            {
                return _toolbarCollapsed;
            }
            set
            {
                _toolbarCollapsed = value;
                ClientEvents.Add(HtmlEditorClientEvents.ToolbarCollapsed, _toolbarCollapsed);
            }
        }

        private string _toolbarExpanding;

        /// <summary>
        /// Event fired before a toolbar is expanded.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.ToolbarExpandingEventAttributeName)]
        public string ToolbarExpanding
        {
            get
            {
                return _toolbarExpanding;
            }
            set
            {
                _toolbarExpanding = value;
                ClientEvents.Add(HtmlEditorClientEvents.ToolbarExpanding, _toolbarExpanding);
            }
        }

        private string _toolbarExpanded;

        /// <summary>
        /// Event fired after a toolbar is expanded.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.ToolbarExpandedEventAttributeName)]
        public string ToolbarExpanded
        {
            get
            {
                return _toolbarExpanded;
            }
            set
            {
                _toolbarExpanded = value;
                ClientEvents.Add(HtmlEditorClientEvents.ToolbarExpanded, _toolbarExpanded);
            }
        }

        private string _cut;

        /// <summary>
        /// Event is fired on keyboard cut action.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.CutEventAttributeName)]
        public string Cut
        {
            get
            {
                return _cut;
            }
            set
            {
                _cut = value;
                ClientEvents.Add(HtmlEditorClientEvents.Cut, _cut);
            }
        }

        private string _copy;

        /// <summary>
        /// Event is fired on keyboard copy action.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.CopyEventAttributeName)]
        public string Copy
        {
            get
            {
                return _copy;
            }
            set
            {
                _copy = value;
                ClientEvents.Add(HtmlEditorClientEvents.Copy, _copy);
            }
        }

        private string _paste;

        /// <summary>
        /// Event is fired on keyboard paste action.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.PasteEventAttributeName)]
        public string Paste
        {
            get
            {
                return _paste;
            }
            set
            {
                _paste = value;
                ClientEvents.Add(HtmlEditorClientEvents.Paste, _paste);
            }
        }

        private string _undo;

        /// <summary>
        /// Event is fired on keyboard undo action.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.UndoEventAttributeName)]
        public string Undo
        {
            get
            {
                return _undo;
            }
            set
            {
                _undo = value;
                ClientEvents.Add(HtmlEditorClientEvents.Undo, _undo);
            }
        }

        private string _redo;

        /// <summary>
        /// Event is fired on keyboard redo action.
        /// </summary>
        [HtmlAttributeName(Constants.HtmlEditorTagHelper.RedoEventAttributeName)]
        public string Redo
        {
            get
            {
                return _redo;
            }
            set
            {
                _redo = value;
                ClientEvents.Add(HtmlEditorClientEvents.Redo, _redo);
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

            context.Items.Add<HtmlEditorTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new HtmlEditorRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
