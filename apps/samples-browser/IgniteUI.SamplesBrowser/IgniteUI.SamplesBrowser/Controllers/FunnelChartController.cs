using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class FunnelChartController : Controller
    {
        //
        // GET: /FunnelChart/
        [ActionName("server-binding")]
        public ActionResult BindCollection()
        {
            var data = new List<BudgetData>()
            {
                new BudgetData { Budget = 30, Department = "$$(Chart_lbl_administration)" },
                new BudgetData { Budget = 50, Department = "$$(Chart_lbl_sales)" },
                new BudgetData { Budget = 60, Department = "$$(Chart_lbl_it)" },
                new BudgetData { Budget = 50, Department = "$$(Chart_lbl_marketing)" },
                new BudgetData { Budget = 100, Department = "$$(Chart_lbl_development)" },
                new BudgetData { Budget = 20, Department = "$$(Chart_lbl_support)" }
            };
            return View("server-binding", data.AsQueryable());            
        }
        
        [ActionName("getBudget")]
        public JsonResult GetBudget()
        {
            var data = new List<BudgetData>()
            {
                new BudgetData { Budget = 30, Department = "$$(Chart_lbl_administration)" },
                new BudgetData { Budget = 50, Department = "$$(Chart_lbl_sales)" },
                new BudgetData { Budget = 60, Department = "$$(Chart_lbl_it)" },
                new BudgetData { Budget = 50, Department = "$$(Chart_lbl_marketing)" },
                new BudgetData { Budget = 100, Department = "$$(Chart_lbl_development)" },
                new BudgetData { Budget = 20, Department = "$$(Chart_lbl_support)" }
            };

            return Json(data);
        }
    }

    public class BudgetData
    {
        public decimal Budget { get; set; }
        public string Department { get; set; }
    }
}
