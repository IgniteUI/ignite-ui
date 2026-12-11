using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class RatingController : Controller
    {
        //
        // GET: /Rating/

        [ActionName("aspnet-mvc-helper")]
        public ActionResult AspNetMvcHelper()
        {
            return View("aspnet-mvc-helper");
        }   

    }
}
