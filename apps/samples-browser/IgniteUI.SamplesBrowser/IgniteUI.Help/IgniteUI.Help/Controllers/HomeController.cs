using IgniteUI.Help.Models.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace IgniteUI.Help.Controllers
{
    public class HomeController : Controller
    {
        // GET: Home
        public ActionResult Index()
        {
            var viewModel = ViewModelFactory.CreateIndexViewModel();
            viewModel.Content = "This is cool, it looks like igniteui.com!";
            return View(viewModel);
        }
    }
}