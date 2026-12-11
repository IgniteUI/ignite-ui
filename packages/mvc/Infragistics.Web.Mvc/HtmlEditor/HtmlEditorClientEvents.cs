using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Client events exposed by the igHtmlEditor widget
    /// </summary>
    public static class HtmlEditorClientEvents
    {
        /// <summary>
        /// Event fired before the html editor widget has been rendered.
        /// </summary>
        public const string Rendering = "rendering";
        
        /// <summary>
        /// Event fired after the whole html editor widget has been rendered.
        /// </summary>
	    public const string Rendered = "rendered";

        /// <summary>
        /// Event fired before a toolbar item is clicked.
        /// </summary>
        public const string ActionExecuting = "actionExecuting";

        /// <summary>
        /// Event fired after a toolbar item is clicked.
        /// </summary>
	    public const string ActionExecuted = "actionExecuted";

        /// <summary>
        /// Event fired before a toolbar is collapsed.
        /// </summary>
        public const string ToolbarCollapsing = "toolbarCollapsing";

        /// <summary>
        /// Event fired after a toolbar is collapsed.
        /// </summary>
        public const string ToolbarCollapsed = "toolbarCollapsed";

        /// <summary>
        /// Event fired before a toolbar is expanded.
        /// </summary>
        public const string ToolbarExpanding = "toolbarExpanding";

        /// <summary>
        /// Event fired after a toolbar is expanded.
        /// </summary>
        public const string ToolbarExpanded = "toolbarExpanded";

        /// <summary>
        /// Event is fired on keyboard cut action.
        /// </summary>
        public const string Cut = "cut";

        /// <summary>
        /// Event is fired on keyboard copy action.
        /// </summary>
        public const string Copy = "copy";

        /// <summary>
        /// Event is fired on keyboard paste action.
        /// </summary>
	    public const string Paste = "paste";

        /// <summary>
        /// Event is fired on keyboard undo action.
        /// </summary>
        public const string Undo = "undo";

        /// <summary>
        /// Event is fired on keyboard redo action.
        /// </summary>
        public const string Redo = "redo";
    }
}