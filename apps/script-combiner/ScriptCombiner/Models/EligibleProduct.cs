using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.ScriptCombiner.Models
{
    public class EligibleProduct
    {
        public Product Product { get; set; }
        public List<string> UserRoles { get; set; }
    }
}