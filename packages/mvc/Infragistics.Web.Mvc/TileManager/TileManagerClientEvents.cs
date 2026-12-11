using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Client events exposed by the igTileManager widget
    /// </summary>
    public static class TileManagerClientEvents
    {
        /// <summary>
        /// Event fired prior to databinding.
        /// </summary>
        public const string DataBinding = "dataBinding";

        /// <summary>
        /// Event fired after databinding is complete but rendering has not yet started.
        /// </summary>
        public const string DataBound = "dataBound";

        /// <summary>
        /// Event fired prior to starting the rendering of the widget, item descriptions should be present at this point if they are not provided by the user but are generated internally.
        /// </summary>
        public const string Rendering = "rendering";

        /// <summary>
        /// Event fired after the widget has built and attach all the DOM it is rendering.
        /// </summary>
        public const string Rendered = "rendered";

        /// <summary>
        /// Event fired prior to a tile move from normal to focused state.
        /// </summary>
        public const string TileFocusing = "tileFocusing";

        /// <summary>
        /// Event fired after focusing animation has completed.
        /// </summary>
        public const string TileFocused = "tileFocused";

        /// <summary>
        /// Event fired prior to moving all tiles back to their original state.
        /// </summary>
        public const string TilesRestoring = "tilesRestoring";

        /// <summary>
        /// Event fired after all tiles have arranged back into their original positions.
        /// </summary>
        public const string TilesRestored = "tilesRestored";

        /// <summary>
        /// Event fired prior to a tile being minimized.
        /// </summary>
        public const string TileMinimizing = "tileMinimizing";

        /// <summary>
        /// Event fired after a tile has been minimized.
        /// </summary>
        public const string TileMinimized = "tileMinimized";

        /// <summary>
        /// Event fired prior to a tile expanding from a minimized state.
        /// </summary>
        public const string TileMaximizing = "tileMaximizing";

        /// <summary>
        /// Event fired after a tile has been expanded from a minimized state.
        /// </summary>
        public const string TileMaximized = "tileMaximized";
    }
}