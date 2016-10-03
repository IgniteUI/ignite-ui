using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNet.Mvc;
using Infragistics.Web.Mvc;
using SampleData;

// For more information on enabling MVC for empty projects, visit http://go.microsoft.com/fwlink/?LinkID=397860

namespace Mvc6_sample
{
    public class GridController : Controller
    {
        static DataUtil data = new DataUtil();

        // GET: /<controller>/
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Updating()
        {
            return View();
        }

        [GridDataSourceAction]
        public ActionResult GetData(object thing)
        {
            return View(data.Products.AsQueryable().OrderBy(o => o.ProductID));
        }

        public JsonResult SaveAllTheChanges(String ig_transactions)
        {
            //	Handle grid data.
            GridModel m = new GridModel();
            List<Transaction<Product>> transactions = m.LoadTransactions<Product>(ig_transactions);

            foreach (Transaction<Product> trans in transactions)
            {
                if (trans.type == "newrow")
                {
                    data.AddProduct(trans.row);
                }
                else if (trans.type == "deleterow")
                {
                    var product = (from p in data.Products
                                   where p.ProductID == Int32.Parse(trans.rowId)
                                   select p).Single();

                    data.RemoveProduct(product);
                }
                else if (trans.type == "row")
                {
                    data.UpdateProduct(trans.row);
                }
            }

            //	Setup response.
            Dictionary<string, object> response = new Dictionary<string, object>();
            response.Add("Success", true);  //	Required to clear grid transactions on client.
            response.Add("result", "Updated!");

            JsonResult result = new JsonResult(response);
            return result;
        }
    }
}
