namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents an ordered sequence of members.
    /// </summary>
    public class Tuple : Base.Tuple
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Tuple"/> class.
        /// </summary>
        /// <param name="members">The members included in the tuple.</param>
        public Tuple(OlapElementCollection<IMember> members)
            : base(members)
        {
        }

        #endregion
    }
}
