using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNet.Mvc;
using SampleData;
using Mvc6_sample.Models;

// For more information on enabling MVC for empty projects, visit http://go.microsoft.com/fwlink/?LinkID=397860

namespace Mvc6_sample.Controllers
{
    public class ChartController : Controller
    {
        static DataUtil data = new DataUtil();

        // GET: /<controller>/
        public IActionResult Index()
        {
            return View(data.Products.AsQueryable().OrderBy(o => o.UnitsInStock));
        }

        public IActionResult Bullet()
        {
            return View(data.Products.AsQueryable().OrderBy(o => o.UnitsInStock));
        }

        public IActionResult Doughnut()
        {
            ProductItemCollection products = new ProductItemCollection();
            return View(products);
        }

        public IActionResult Funnel()
        {
            List<BudgetData> funnelData = new List<BudgetData>()
            {
                new BudgetData { Budget = 30, Department = "Administration" },
                new BudgetData { Budget = 50, Department = "Sales" },
                new BudgetData { Budget = 60, Department = "IT" },
                new BudgetData { Budget = 50, Department = "Marketing" },
                new BudgetData { Budget = 100, Department = "Development" },
                new BudgetData { Budget = 20, Department = "Support" }
            };
            return View(funnelData.AsQueryable());
        }

        public IActionResult Pie()
        {
            List<BudgetData> companyBudget = new List<BudgetData>
            {
            new BudgetData { Budget = 950000, Department = "Accounting" },
            new BudgetData { Budget = 1500000, Department = "Sales" },
            new BudgetData { Budget = 1400000, Department = "Marketing" },
            new BudgetData { Budget = 2000000, Department = "Logistics" },
            new BudgetData { Budget = 500000, Department = "IT" }
            };
            return View(companyBudget.AsQueryable());
        }

        public IActionResult Sparkline()
        {
            List<Invoice> invoices = new List<Invoice>
            {
                new Invoice{OrderDate = new DateTime(2012,8,23), ExtendedPrice = 356.89m },
                new Invoice{OrderDate = new DateTime(2012,8,23), ExtendedPrice = 500.98m },
                new Invoice{OrderDate = new DateTime(2012,8,23), ExtendedPrice = 125.98m },
                new Invoice{OrderDate = new DateTime(2012,8,24), ExtendedPrice = 56.23m },
                new Invoice{OrderDate = new DateTime(2012,8,24), ExtendedPrice = 895.60m },
                new Invoice{OrderDate = new DateTime(2012,8,24), ExtendedPrice = 400.56m },
                new Invoice{OrderDate = new DateTime(2012,8,25), ExtendedPrice = 600.25m },
                new Invoice{OrderDate = new DateTime(2012,8,25), ExtendedPrice = 986.30m },
                new Invoice{OrderDate = new DateTime(2012,8,26), ExtendedPrice = 111.26m },
                new Invoice{OrderDate = new DateTime(2012,8,26), ExtendedPrice = 356.25m },
                new Invoice{OrderDate = new DateTime(2012,8,26), ExtendedPrice = 29.65m },
            };
            return View(invoices.AsQueryable());
        }
    }
}
