using System;
using System.Collections.Generic;
using System.Linq;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    ///<summary>
    ///wrapper around LegendBaseModel class
    ///</summary>
    public abstract partial class LegendBase<T, M, A>
        where T : class
        where M : LegendBaseModel, new()
        where A : LegendBase<T, M, A>
    {
        private M _model = new M();

        /// <summary>
        /// Stores configuration information for a LegendBase.
        /// </summary>
        public M Model { get { return _model; } }
    }
}