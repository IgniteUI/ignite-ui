using System.Collections.Generic;

namespace Infragistics.Web.AspNetCore.Tests.Infrastructure
{
    /// <summary>A small hierarchy of records for the grids and the tree.</summary>
    public class Employee
    {
        public int ID { get; set; }
        public string Name { get; set; }
        public List<Employee> Employees { get; set; }

        /// <summary>Ann (Dan, Eve), Bob (Fay), Cid.</summary>
        public static List<Employee> Hierarchy()
        {
            return new List<Employee>
            {
                new Employee { ID = 1, Name = "Ann", Employees = new List<Employee>
                {
                    new Employee { ID = 4, Name = "Dan" },
                    new Employee { ID = 5, Name = "Eve" },
                } },
                new Employee { ID = 2, Name = "Bob", Employees = new List<Employee>
                {
                    new Employee { ID = 6, Name = "Fay" },
                } },
                new Employee { ID = 3, Name = "Cid" },
            };
        }
    }
}
