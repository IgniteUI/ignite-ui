using System.Collections.Generic;
using System.IO;
using System.Linq;
using IgniteUI.SamplesBrowser.Application;
using Microsoft.AspNetCore.Hosting;
using Newtonsoft.Json;

namespace IgniteUI.SamplesBrowser.Models.Repositories
{
    public class OrgChartEmployeesRepository
    {
        private static IEnumerable<OrgChartEmployee> employees;

        static OrgChartEmployeesRepository()
        {
            // Was JavaScriptSerializer; Json.NET reads the same "\/Date(…)\/" dates.
            string contentRoot = SamplesBrowserContext.GetService<IWebHostEnvironment>().ContentRootPath;
            var orgChartData = File.ReadAllText(Path.Combine(contentRoot, "data-files", "org-chart-data.json"));

            employees = JsonConvert.DeserializeObject<List<OrgChartEmployee>>(orgChartData);
        }

        public static IEnumerable<OrgChartEmployee> GetEmployees()
        {
            return OrgChartEmployeesRepository.employees;
        }

        public static IEnumerable<OrgChartEmployee> GetDirectors()
        {
            var x = FetchDirectors(OrgChartEmployeesRepository.employees).Select(e => new OrgChartEmployee()
            {
                EmployeeID = e.EmployeeID,
                FirstName = e.FirstName,
                LastName = e.LastName
            });

            return x;
        }

        private static IEnumerable<OrgChartEmployee> FetchDirectors(IEnumerable<OrgChartEmployee> employees)
        {
            var list = employees
                .Where(e => e.Position == "Sales Director");

            foreach (var e in employees.Where(s => s.Subs.Count > 0))
            {
                list = list.Concat(FetchDirectors(e.Subs));
            }

            return list;
        }
    }
}