using System.Collections.Generic;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Base interface for implementation of MDX axis.
    /// </summary>
    public interface IMdxAxis : IMdxExpression
    {
        /// <summary>
        /// Gets list of all <see cref="IMdxSet"/> elements included in the MDX axis which this instance describes.
        /// </summary>
        IEnumerable<IMdxSet> GetMdxSets();

        /// <summary>
        /// Adds a <see cref="IMdxSet"/> to this axis.
        /// </summary>
        /// <param name="mdxSet"></param>
        void AddSet(IMdxSet mdxSet);

        /// <summary>
        /// Gets or sets the index of this axis.
        /// </summary>
        /// <value>The index of the axis.</value>
        int AxisIndex { get; set; }
    }
}