using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class LayoutManagerController : Controller
    {
        [ActionName("aspnet-mvc-helper")]
        public ActionResult BasicMvcHelper()
        {
            return View("aspnet-mvc-helper");
        }     
    }
}
