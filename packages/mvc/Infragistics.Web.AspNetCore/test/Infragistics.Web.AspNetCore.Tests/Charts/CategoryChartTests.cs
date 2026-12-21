using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Charts
{
    /// <summary>The markup of the CategoryChart helper (IgniteUI/igniteui-jquery#59).</summary>
    public class CategoryChartTests
    {
        public class Sale
        {
            public string Month { get; set; }
            public double Total { get; set; }
        }

        private static readonly List<Sale> Sales = new List<Sale>
        {
            new Sale { Month = "Jan", Total = 10 },
            new Sale { Month = "Feb", Total = 12 },
        };

        [Fact]
        public async Task RendersItsContainerBeforeTheInitializationScript()
        {
            await using TestSite site = await TestSite.StartAsync();
            IHtmlHelper<object> html = TestHtml.Helper<object>(site);

            string markup = html.Infragistics().CategoryChart<Sale>(Sales.AsQueryable())
                .ID("chart")
                .Width("400px")
                .DataSource(Sales.AsQueryable())
                .DataBind()
                .Render()
                .ToString();

            Assert.DoesNotContain("TagBuilder", markup);
            Assert.StartsWith("<div id=\"chart\"></div>", markup);
            Assert.Contains("$('#chart').igCategoryChart(", markup);
        }
    }
}
