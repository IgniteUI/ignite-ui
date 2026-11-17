using System.Collections.Generic;
using System.Linq;
using System.Web.Hosting;
using System.Web.Script.Serialization;

namespace IgniteUI.SamplesBrowser.Models.Repositories
{
    public class OrgChartEmployeesRepository
    {
        private static IEnumerable<OrgChartEmployee> employees;

        static OrgChartEmployeesRepository()
        {
            var serializer = new JavaScriptSerializer();
            serializer.MaxJsonLength = 20971520;

            var orgChartData = System.IO.File.ReadAllText(HostingEnvironment.MapPath(@"~/data-files/org-chart-data.json"));

            employees = serializer.Deserialize<IEnumerable<OrgChartEmployee>>(orgChartData);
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