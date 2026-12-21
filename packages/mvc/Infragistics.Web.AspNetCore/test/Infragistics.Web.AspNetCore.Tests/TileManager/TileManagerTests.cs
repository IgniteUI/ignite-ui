using System.Linq;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.TileManager
{
    /// <summary>The splitter options of the TileManager helper (IgniteUI/igniteui-jquery#68).</summary>
    public class TileManagerTests
    {
        private static async Task<string> RenderAsync(System.Func<TileManagerWrapper, TileManagerWrapper> options)
        {
            await using TestSite site = await TestSite.StartAsync();
            IHtmlHelper<object> html = TestHtml.Helper<object>(site);
            TileManagerWrapper tileManager = html.Infragistics().TileManager(Employee.Hierarchy().AsQueryable()).ID("dashboard");
            return options(tileManager).DataBind().Render().ToString();
        }

        [Fact]
        public async Task RendersTheSplitterOptions()
        {
            string markup = await RenderAsync(tm => tm.SplitterOptions(so => so
                .Enabled(true)
                .Collapsed(false)
                .Collapsible(true)
                .AddClientEvent("collapsed", "onSplitterCollapsed")));

            Assert.Contains("splitterOptions: { enabled: true, collapsed: false, collapsible: true, "
                + "events: { collapsed: function(evt,ui){try{return onSplitterCollapsed(evt,ui);}catch(ex){}} } }", markup);
        }

        [Fact]
        public async Task RendersNoSplitterOptionsByDefault()
        {
            Assert.DoesNotContain("splitterOptions", await RenderAsync(tm => tm));
        }
    }
}
