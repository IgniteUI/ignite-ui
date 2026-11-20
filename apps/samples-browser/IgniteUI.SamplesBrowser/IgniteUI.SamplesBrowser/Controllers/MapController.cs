using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Hosting;
using Newtonsoft.Json;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class MapController : Controller
    {
        private readonly IWebHostEnvironment _environment;

        public MapController(IWebHostEnvironment environment)
        {
            _environment = environment;
        }

        //
        // GET: /FunnelChart/
        [ActionName("binding-to-collection")]
        public ActionResult BindCollection()
        {
            //  Get the content of the world-cities.js file and extract the array data only
            //  excluding the opening variable declaration
            var jsFileName = System.IO.Path.Combine(_environment.ContentRootPath, "data-files", "world-cities.js");
            var jsFileContent = System.IO.File.ReadAllText(jsFileName);
            var openingBracePos = jsFileContent.IndexOf('[');
            var closingBracePos = jsFileContent.IndexOf(']');
            var jsonContent = jsFileContent.Substring(openingBracePos, closingBracePos - openingBracePos + 1);

            //  De-serialize WorldCities data from a JavaScript array into List<WorldCity>
            var wordlCities = JsonConvert.DeserializeObject<List<WorldCity>>(jsonContent);

            return View("binding-to-collection", wordlCities.AsQueryable());
        }
    }

    public class WorldCity
    {
        public string Name { get; set; }
        public string Country { get; set; }
        public double Latitude { get; set; }
        public double Longitude { get; set; }
    }
}
