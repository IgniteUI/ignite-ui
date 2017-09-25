using Infragistics.Olap.Core.Data;
using System.Collections.Generic;
namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    internal class MeasureList : ICoreOlapElement
    {
        public string Name { get; set; }
        public string Caption { get; set; }

        string ICoreOlapElement.UniqueName
        {
            get
            {
                return this.Name;
            }
            set
            {
                this.Name = value;
            }
        }

        public IList<Measure> Measures { get; set; }
    }    
}
