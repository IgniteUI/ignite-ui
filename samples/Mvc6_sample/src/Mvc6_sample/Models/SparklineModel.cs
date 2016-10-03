using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Mvc6_sample.Models
{
    public class Invoice
    {
        public Nullable<System.DateTime> OrderDate { get; set; }
        public Nullable<decimal> ExtendedPrice { get; set; }
    }
}
