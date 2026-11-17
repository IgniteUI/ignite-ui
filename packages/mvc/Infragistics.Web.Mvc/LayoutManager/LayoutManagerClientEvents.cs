using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Client events exposed by the igLayoutManager widget
    /// </summary>
    public static class LayoutManagerClientEvents
    {
        /// <summary>
        /// Event fired before an item is rendered in the container.
        /// </summary>
        public const string ItemRendering = "itemRendering";

        /// <summary>
        /// Event fired after an item has been rendered in the container.
        /// </summary>
        public const string ItemRendered = "itemRendered";

        /// <summary>
        /// Event fired before an item is going to accomodate 100% of the container's width/height.
        /// </summary>
        public const string Rendered = "rendered";
    }
}