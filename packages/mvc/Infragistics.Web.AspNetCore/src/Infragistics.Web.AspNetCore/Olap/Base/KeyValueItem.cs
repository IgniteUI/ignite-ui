using System.Collections.Generic;

namespace Infragistics.Olap.Core
{
    internal class KeyValueItem
    {
        /// <summary>
        /// Returns or sets the key for this item.
        /// </summary>
        public string Key { get; set; }

        /// <summary>
        /// Returns or sets the value for this item.
        /// </summary>
        public string Value { get; set; }
    }

    internal class AxisElement
    {
        public AxisElement(string name, IList<string> memberNames)
        {
            this.Name = name;
            this.MemberNames = memberNames;
        }

        public string Name { get; private set; }
        public IList<string> MemberNames { get; private set; }
    }
}