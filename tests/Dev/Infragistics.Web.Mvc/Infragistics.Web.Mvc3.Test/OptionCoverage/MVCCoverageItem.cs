using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Web.Mvc3.Test.OptionCoverage
{
    class MVCCoverageItem
    {
        public string OptionName { get; set; }

        public string Parent { get; set; }
    }

    class MVCCoverageItemComparer : IEqualityComparer<MVCCoverageItem>
    {
        public bool Equals(MVCCoverageItem x, MVCCoverageItem y)
        {
            bool result = x.Parent == y.Parent && x.OptionName == y.OptionName;
            return result;
        }

        public int GetHashCode(MVCCoverageItem obj)
        {
            return obj.OptionName.GetHashCode();
        }
    }
}
