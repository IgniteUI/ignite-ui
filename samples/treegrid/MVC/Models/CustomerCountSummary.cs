using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace MvcApplication_ColumnFixingIssue.Models
{
    public class CustomerCountSummary
    {
        public string CategoryLabel { get; set; }
        public int CustomerCount { get; set; }
    }
}