using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models
{
    public class OrgChartEmployee
    {
        public int EmployeeID { get; set; }
        public string Picture { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Position { get; set; }
        public DateTime HireDate { get; set; }
        public decimal AnnualSalary { get; set; }
        public string Region { get; set; }
        public int ReportsTo { get; set; }
        public List<OrgChartEmployee> Subs { get; set; }
    }
}