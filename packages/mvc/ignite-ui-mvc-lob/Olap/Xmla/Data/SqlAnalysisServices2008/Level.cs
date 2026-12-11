namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a level within a hierarchy
    /// </summary>
    public class Level : Base.Level
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Level"/> class.
        /// </summary>
        /// <param name="name">The name of the level.</param>
        /// <param name="caption">The caption of the level.</param>
        /// <param name="uniqueName">The unique name of the level.</param>
        /// <param name="description">The description.</param>
        /// <param name="depth">The distance of the level from the root of the level. Root level is zero (0)</param>
        /// <param name="parentHierarchy">The parent hierarchy.</param>
        public Level(string name, string caption, string uniqueName, string description, int depth, IHierarchy parentHierarchy) : base(name, caption, uniqueName, description, depth, parentHierarchy)
        {
        }

        #endregion
    }
}
