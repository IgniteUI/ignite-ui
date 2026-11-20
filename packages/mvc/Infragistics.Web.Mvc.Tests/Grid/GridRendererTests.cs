using Xunit;

namespace Infragistics.Web.Mvc.Tests.Grid
{
    /// <summary>The container and initialization script GridRenderer writes for a grid model.</summary>
    public class GridRendererTests
    {
        private static GridModel Model()
        {
            GridModel model = new GridModel { ID = "employees", AutoGenerateColumns = false, PrimaryKey = "ID" };
            model.Columns.Add(new GridColumn { Key = "ID", HeaderText = "ID", DataType = "number" });
            model.Columns.Add(new GridColumn { Key = "Name", HeaderText = "Name", DataType = "string" });
            return model;
        }

        [Fact]
        public void RendersATableAndInitializesIgGridOnIt()
        {
            string html = new GridRenderer(null, Model()).Render();

            Assert.StartsWith("<table id=\"employees\"></table>", html);
            Assert.Contains("<script type=\"text/javascript\">$(function () {$('#employees').igGrid(", html);
            Assert.Contains("\"primaryKey\":\"ID\"", html);
            Assert.Contains("\"key\":\"Name\"", html);
            Assert.EndsWith(");});</script>", html);
        }

        [Fact]
        public void InitializesIgHierarchicalGridWhenThereAreColumnLayouts()
        {
            GridModel model = Model();
            GridColumnLayoutModel layout = new GridColumnLayoutModel { Key = "Employees", PrimaryKey = "ID", ForeignKey = "ID" };
            model.ColumnLayouts.Add(layout);

            string html = new GridRenderer(null, model).Render();

            Assert.Contains("$('#employees').igHierarchicalGrid(", html);
        }

        [Fact]
        public void RendersOnTheExistingElementWhenAsked()
        {
            string html = new GridRenderer(null, Model()).Render(useExistingElement: true);

            Assert.DoesNotContain("<table", html);
            Assert.Contains("$('#employees').igGrid(", html);
        }
    }
}
