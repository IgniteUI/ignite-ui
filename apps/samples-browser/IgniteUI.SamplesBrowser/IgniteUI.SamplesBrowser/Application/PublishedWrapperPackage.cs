#if IGNITEUI_WRAPPER_PACKAGE
using System;
using Infragistics.Web.Mvc;

namespace IgniteUI.SamplesBrowser
{
    /// <summary>
    /// The build against the published wrapper package (-p:IgniteUIWrapperSource=package, IGNITEUI_WRAPPER_PACKAGE): the
    /// package's TileManagerWrapper has no SplitterOptions (IgniteUI/igniteui-jquery#68, added in packages/mvc), so that the view of
    /// tile-manager/aspnet-mvc-helper compiles, this one accepts the options and leaves the package's default splitter
    /// (enabled and expanded, not collapsible).
    /// </summary>
    public static class PublishedWrapperPackage
    {
        public static TileManagerWrapper SplitterOptions(this TileManagerWrapper tileManager, Action<SplitterOptionsIgnored> options)
        {
            return tileManager;
        }

        public sealed class SplitterOptionsIgnored
        {
            public SplitterOptionsIgnored Enabled(bool? enabled) => this;

            public SplitterOptionsIgnored Collapsed(bool? collapsed) => this;

            public SplitterOptionsIgnored Collapsible(bool? collapsible) => this;
        }
    }
}
#endif
