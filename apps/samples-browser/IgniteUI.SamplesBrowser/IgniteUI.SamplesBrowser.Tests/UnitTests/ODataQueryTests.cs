using System;
using System.Collections.Generic;
using System.Linq;
using IgniteUI.SamplesBrowser.Application.Model;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests
{
    /// <summary>The OData v3 query options the data service (/api) applies, as igDataSource and igCombo send them.</summary>
    [TestClass]
    public class ODataQueryTests
    {
        public class Item
        {
            public int ID { get; set; }
            public string Name { get; set; }
            public decimal? Price { get; set; }
            public short? Stock { get; set; }
            public bool Active { get; set; }
            public DateTime? Date { get; set; }
        }

        private static readonly List<Item> Items = new List<Item>
        {
            new Item { ID = 1, Name = "Chai", Price = 18m, Stock = 39, Active = true, Date = new DateTime(1996, 7, 4) },
            new Item { ID = 2, Name = "Chang", Price = 19m, Stock = 17, Active = false, Date = new DateTime(1996, 7, 5) },
            new Item { ID = 3, Name = "Aniseed Syrup", Price = 10m, Stock = 13, Active = true, Date = new DateTime(1997, 1, 1) },
            new Item { ID = 4, Name = "O'Brien's Sauce", Price = null, Stock = null, Active = false, Date = null },
            new Item { ID = 5, Name = null, Price = 21.35m, Stock = 0, Active = true, Date = new DateTime(1998, 5, 6) },
        };

        private static int[] Ids(ODataQuery query)
        {
            return query.Apply(Items.AsQueryable()).Records.Cast<Item>().Select(i => i.ID).ToArray();
        }

        private static int[] Filter(string filter)
        {
            return Ids(new ODataQuery { Filter = filter });
        }

        [TestMethod]
        public void StringFunctionsAsIgDataSourceSendsThem()
        {
            CollectionAssert.AreEqual(new[] { 1, 2 }, Filter("startswith(tolower(Name),'ch') eq true"));
            CollectionAssert.AreEqual(new[] { 3 }, Filter("endswith(Name,'Syrup') eq true"));
            CollectionAssert.AreEqual(new[] { 2, 3 }, Filter("indexof(tolower(Name),'an') ge 0"));
            CollectionAssert.AreEqual(new[] { 1, 4, 5 }, Filter("indexof(tolower(Name),'an') eq -1"));
            CollectionAssert.AreEqual(new[] { 1, 2 }, Filter("substringof('ch',tolower(Name)) eq true"));
            CollectionAssert.AreEqual(new[] { 3 }, Filter("length(Name) gt 10 and length(Name) lt 14"));
            // A quote is doubled in a literal.
            CollectionAssert.AreEqual(new[] { 4 }, Filter("Name eq 'O''Brien''s Sauce'"));
        }

        [TestMethod]
        public void NullTextDoesNotThrow()
        {
            CollectionAssert.AreEqual(new[] { 5 }, Filter("Name eq null"));
            CollectionAssert.AreEqual(new[] { 1, 2, 3, 4 }, Filter("Name ne null"));
            CollectionAssert.AreEqual(new int[0], Filter("tolower(Name) eq 'x'"));
        }

        [TestMethod]
        public void ComparisonsConvertNumbersAndNullables()
        {
            CollectionAssert.AreEqual(new[] { 1, 2 }, Filter("Price ge 18 and Price le 19"));
            CollectionAssert.AreEqual(new[] { 5 }, Filter("Price gt 21.3"));
            CollectionAssert.AreEqual(new[] { 4 }, Filter("Stock eq null"));
            CollectionAssert.AreEqual(new[] { 1, 3, 5 }, Filter("Active eq true"));
            CollectionAssert.AreEqual(new[] { 2, 4 }, Filter("not (Active eq true)"));
        }

        [TestMethod]
        public void DatesAsIgDataSourceSendsThem()
        {
            CollectionAssert.AreEqual(new[] { 1 }, Filter("day(Date) eq 4 and month(Date) eq 7 and year(Date) eq 1996"));
            CollectionAssert.AreEqual(new[] { 3, 5 }, Filter("Date gt DateTime'1996-07-05T23:59:59'"));
            CollectionAssert.AreEqual(new[] { 1 }, Filter("Date lt DateTime'1996-07-05'"));
        }

        [TestMethod]
        public void AndBindsTighterThanOr()
        {
            CollectionAssert.AreEqual(new[] { 1, 3 }, Filter("ID eq 1 or ID eq 3 and Active eq true"));
            CollectionAssert.AreEqual(new[] { 3 }, Filter("(ID eq 2 or ID eq 3) and Active eq true"));
        }

        [TestMethod]
        public void OrderBySkipTopAndInlineCount()
        {
            var query = new ODataQuery { Filter = "Price ne null", OrderBy = "Active desc, Price", Skip = 1, Top = 2, InlineCount = true };
            var result = query.Apply(Items.AsQueryable());
            CollectionAssert.AreEqual(new[] { 1, 5 }, result.Records.Cast<Item>().Select(i => i.ID).ToArray());
            // Counted after the filter, before paging.
            Assert.AreEqual(4L, result.Count);
            Assert.IsNull(new ODataQuery { Top = 1 }.Apply(Items.AsQueryable()).Count);
        }

        [TestMethod]
        public void SelectReturnsOnlyTheNamedProperties()
        {
            var record = (IDictionary<string, object>)new ODataQuery { Select = "id, Name", Top = 1 }.Apply(Items.AsQueryable()).Records.Single();
            CollectionAssert.AreEquivalent(new[] { "ID", "Name" }, record.Keys.ToArray());
            Assert.AreEqual("Chai", record["Name"]);
        }

        [TestMethod]
        public void InvalidQueriesAreRejected()
        {
            foreach (string filter in new[] { "Foo eq 1", "Name eq", "Name eq 'x", "Name eq 1", "Date gt true", "frob(Name)", "ID eq 1)" })
                Assert.ThrowsExactly<FormatException>(() => Filter(filter), filter);
            Assert.ThrowsExactly<FormatException>(() => Ids(new ODataQuery { OrderBy = "Foo" }));
            Assert.ThrowsExactly<FormatException>(() => Ids(new ODataQuery { Select = "ID,Foo" }));
        }
    }
}
