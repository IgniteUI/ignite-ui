using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Web.Mvc;
using Infragistics.Web.Mvc.Tests.Infrastructure;
using Xunit;

namespace Infragistics.Web.Mvc.Tests.Tree
{
    /// <summary>The data TreeModel answers igTree's load on demand requests with.</summary>
    public class TreeModelTests
    {
        // What igTree sends for its bindings.
        private const string Binding = "textKey:Name,primaryKey:ID,valueKey:ID,expandedKey:__expanded__,checkedKey:__checked__";

        private static List<IDictionary<string, object>> Nodes(JsonResult result)
        {
            return ((IEnumerable)result.Data).Cast<IDictionary<string, object>>().ToList();
        }

        [Fact]
        public void LoadOnDemandAnswersWithTheChildRecordsFields()
        {
            TreeModel model = new TreeModel { DataSource = Employee.Hierarchy().AsQueryable() };

            List<IDictionary<string, object>> nodes = Nodes(model.GetData("ID:1/@Employees", Binding));

            Assert.Equal(new[] { "Dan", "Eve" }, nodes.Select(n => (string)n["Name"]));
            Assert.Equal(new[] { 4, 5 }, nodes.Select(n => (int)n["ID"]));
        }

        [Fact]
        public void WithoutAPathAnswersWithTheRootRecords()
        {
            TreeModel model = new TreeModel { DataSource = Employee.Hierarchy().AsQueryable() };

            List<IDictionary<string, object>> nodes = Nodes(model.GetData(null, Binding));

            Assert.Equal(new[] { "Ann", "Bob", "Cid" }, nodes.Select(n => (string)n["Name"]));
        }
    }
}
