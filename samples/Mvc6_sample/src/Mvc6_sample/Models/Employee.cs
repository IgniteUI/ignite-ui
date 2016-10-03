using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Mvc6_sample.Models
{
    public class Employee
    {
        public int EmployeeID { get; set; }
        public string Name { get; set; }
        public string Level { get; set; }
        public DateTime StartDate { get; set; }
        public Boolean IsActive { get; set; }
        public List<Employee> Employees { get; internal set; }
    }
}
