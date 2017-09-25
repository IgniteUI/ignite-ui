using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents an axis in a Result 
    /// </summary>
    public class ResultAxis : Base.ResultAxis
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="ResultAxis"/> class.
        /// </summary>
        /// <param name="tuples">The tuples included in the axis.</param>
        public ResultAxis(IList<ITuple> tuples)
            : base(tuples)
        {
        }

        #endregion
    }
}
