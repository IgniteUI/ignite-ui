using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper for configuring a PieChartBase with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    /// <typeparam name="M">The type of the model to store configuration information.</typeparam>
    /// <typeparam name="A">The actual concrete type of the wrapper.</typeparam>
    public partial class PieChartBase<T, M, A>
        where T : class
        where M : PieChartBaseModel, new()
        where A : PieChartBase<T, M, A>
    {
        private M _model = new M();

        /// <summary>
        /// Stores configuration information for a PieChartBase.
        /// </summary>
        public M Model { get { return _model; } }

       
    }
}