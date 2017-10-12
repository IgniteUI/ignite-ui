using System.Collections.Generic;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.ThreadingTasks;
#else
using System.Threading.Tasks;
#endif

namespace Infragistics.Olap.Core
{
    internal interface IXmlaDataProvider : IOlapDiscoverDataProvider, IOlapExecuteCommandProvider
    {             
    }
}
