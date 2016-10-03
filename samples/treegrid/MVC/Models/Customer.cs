using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace MvcApplication_ColumnFixingIssue.Models
{
    public class Customer
    {
        public int ID { get; set; }
        public string Name { get; set; }
        public string Tel { get; set; }
        public string Adress { get; set; }
        public bool IsActive { get; set; }
		public IEnumerable<Customer> MyCustomers { get; set; }
    }
}