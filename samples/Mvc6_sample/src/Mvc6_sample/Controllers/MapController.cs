using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNet.Mvc;
using Mvc6_sample.Models;

// For more information on enabling MVC for empty projects, visit http://go.microsoft.com/fwlink/?LinkID=397860

namespace Mvc6_sample.Controllers
{
    public class MapController : Controller
    {
        // GET: /<controller>/
        public IActionResult Index()
        {
            List<WorldCity> worldCities = new List<WorldCity>
            {
                new WorldCity { Name = "Warsaw", Country = "Poland",
                    Latitude = 52.21, Longitude = 21 },
                new WorldCity { Name = "London", Country = "England",
                    Latitude = 51.50, Longitude = 0.12 },
                new WorldCity { Name = "Berlin", Country = "Germany",
                    Latitude = 52.50, Longitude = 13.33 },
                new WorldCity { Name = "Moscow", Country = "Russia",
                    Latitude = 55.75, Longitude = 37.51 },
                new WorldCity { Name = "Sydney", Country = "Australia",
                    Latitude = -33.83, Longitude = 151.2 },
                new WorldCity { Name = "Tokyo", Country = "Japan",
                    Latitude = 35.6895, Longitude = 139.6917 },
                new WorldCity { Name = "Seoul", Country = "South Korea",
                    Latitude = 37.5665, Longitude = 126.9780 },
                new WorldCity { Name = "Delhi", Country = "India",
                    Latitude = 28.6353, Longitude = 77.2250 },
                new WorldCity { Name = "Mumbai", Country = "India",
                    Latitude = 19.0177, Longitude = 72.8562 },
                new WorldCity { Name = "Manila", Country = "Philippines",
                    Latitude = 14.6010, Longitude = 120.9762 },
                new WorldCity { Name = "Shanghai", Country = "China",
                    Latitude = 31.2244, Longitude = 121.4759 },
                new WorldCity { Name = "Mexico City", Country = "Mexico",
                    Latitude = 19.4270, Longitude = -99.1276 },
                new WorldCity { Name = "New York", Country = "United States",
                    Latitude = 40.7561, Longitude = -73.9870 },
                new WorldCity { Name = "Sao Paulo", Country = "Brasil",
                    Latitude = -23.5489, Longitude = -46.6388 },
                new WorldCity { Name = "Los Angeles", Country = "United States",
                    Latitude = 34.0522, Longitude = -118.2434 },
                new WorldCity { Name = "Sofia", Country = "Bulgaria",
                    Latitude = 42.697845, Longitude = 23.321925 }
            };
            return View(worldCities.AsQueryable());
        }
    }
}
