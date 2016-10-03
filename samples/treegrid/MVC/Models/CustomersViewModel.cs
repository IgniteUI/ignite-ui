using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace MvcApplication_ColumnFixingIssue.Models
{
    public class CustomersViewModel
    {
        public IEnumerable<Customer> Customers { get; set; }
        public IEnumerable<CustomerCountSummary> CustomerCountSummaries { get; set; }
    }
}