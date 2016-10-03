using Microsoft.AspNet.Mvc;
using System.Collections.Generic;

namespace Mvc6_sample.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            List<LinkData> data = new List<LinkData>();
            data.Add(new LinkData("Grid", "Grid"));
            data.Add(new LinkData("HierarchicalGrid LoadOnDemand", "HierarchicalGrid", "Index", new { lod = true }));
            data.Add(new LinkData("HierarchicalGrid", "HierarchicalGrid"));
            data.Add(new LinkData("TreeGrid", "TreeGrid"));
            data.Add(new LinkData("PivotGrid", "PivotGrid"));
            data.Add(new LinkData("Chart", "Chart"));
            data.Add(new LinkData("Combo", "Combo"));
            data.Add(new LinkData("Tree", "Tree"));
            data.Add(new LinkData("Upload", "Upload"));
            data.Add(new LinkData("DialogWindow", "DialogWindow"));
            data.Add(new LinkData("HtmlEditor", "HtmlEditor"));
            data.Add(new LinkData("TileManager", "TileManager"));
            data.Add(new LinkData("LayoutManager", "LayoutManager"));
            data.Add(new LinkData("Barcode", "Barcode"));
            data.Add(new LinkData("VideoPlayer", "VideoPlayer"));
            data.Add(new LinkData("RadialGauge", "RadialGauge"));
            data.Add(new LinkData("LinearGauge", "LinearGauge"));
            data.Add(new LinkData("Splitter", "Splitter"));
            data.Add(new LinkData("Editors", "Editors"));
            data.Add(new LinkData("Date Editors", "Editors", "Dates"));
            data.Add(new LinkData("Map", "Map"));
            data.Add(new LinkData("RadialMenu", "RadialMenu"));
            data.Add(new LinkData("BulletGraph", "Chart", "Bullet"));
            data.Add(new LinkData("DoughnutChart", "Chart", "Doughnut"));
            data.Add(new LinkData("FunnelChart", "Chart", "Funnel"));
            data.Add(new LinkData("PieChart", "Chart", "Pie"));
            data.Add(new LinkData("Sparkline", "Chart", "Sparkline"));
            data.Add(new LinkData("Popover", "Popover"));
            return View(data);
        }
    }

    public class LinkData
    {
        public LinkData(string text, string controller, string action = "Index", object routeValues = null)
        {
            LinkText = text;
            Action = action;
            Controller = controller;
            RouteValues = routeValues;
        }

        public string LinkText { get; set; }
        public string Action { get; set; }
        public string Controller { get; set; }
        public object RouteValues { get; set; }
    }
}
