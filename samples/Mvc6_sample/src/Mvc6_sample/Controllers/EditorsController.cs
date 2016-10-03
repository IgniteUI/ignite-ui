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
    public class EditorsController : Controller
    {
        static DataUtil data = new DataUtil();

        // GET: /<controller>/
        public IActionResult Index()
        {
            return View(data.Products.First());
        }

        public IActionResult Dates()
        {
            DateViewModel vm = new DateViewModel();
            vm.date = DateTime.Today;
            return View(vm);
        }
    }
}
