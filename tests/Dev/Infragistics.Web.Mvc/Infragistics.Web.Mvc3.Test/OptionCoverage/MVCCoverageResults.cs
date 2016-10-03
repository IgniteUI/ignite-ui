using System.Collections.Generic;

namespace Infragistics.Web.Mvc3.Test.OptionCoverage
{
    class MVCCoverageResults : List<MVCCoverageItem>
    {
        public bool Passed 
        {
            get { return this.Count == 0; } 
        }
    }
}
