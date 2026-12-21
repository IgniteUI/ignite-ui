using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json.Linq;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Tree
{
    /// <summary>The data TreeModel answers igTree's load on demand requests with (IgniteUI/igniteui-jquery#60).</summary>
    public class TreeModelTests
    {
        // What igTree sends for its bindings.
        private const string Binding = "textKey:Name,primaryKey:ID,valueKey:ID,expandedKey:__expanded__,checkedKey:__checked__";

        [Fact]
        public async Task LoadOnDemandAnswersWithTheChildRecordsFields()
        {
            TreeModel model = new TreeModel { DataSource = Employee.Hierarchy().AsQueryable() };

            JsonResult result = model.GetData("ID:1/@Employees", Binding);

            JArray nodes = JArray.Parse(await TestResults.ExecuteAsync(result));
            Assert.Equal(new[] { "Dan", "Eve" }, nodes.Select(n => (string)n["Name"]));
            Assert.Equal(new[] { 4, 5 }, nodes.Select(n => (int)n["ID"]));
        }

        public interface INamed
        {
            int ID { get; }
            string Name { get; }
        }

        /// <summary>Implements the interface explicitly: only the interface type has the properties.</summary>
        public class Named : INamed
        {
            private readonly int _id;
            private readonly string _name;

            public Named(int id, string name)
            {
                _id = id;
                _name = name;
            }

            int INamed.ID => _id;
            string INamed.Name => _name;
        }

        [Fact]
        public async Task LoadOnDemandOfRecordsOfAnInterfaceTypeUsesTheInterface()
        {
            // Bug #238881: the records' properties come from the element type, an interface here, not from the records' class.
            IQueryable<INamed> roots = new List<INamed> { new Named(1, "Ann"), new Named(2, "Bob") }.AsQueryable();
            TreeModel model = new TreeModel { DataSource = roots };

            JsonResult result = model.GetData(null, "textKey:Name,primaryKey:ID,valueKey:ID");

            JArray nodes = JArray.Parse(await TestResults.ExecuteAsync(result));
            Assert.Equal(new[] { "Ann", "Bob" }, nodes.Select(n => (string)n["Name"]));
        }
    }
}
