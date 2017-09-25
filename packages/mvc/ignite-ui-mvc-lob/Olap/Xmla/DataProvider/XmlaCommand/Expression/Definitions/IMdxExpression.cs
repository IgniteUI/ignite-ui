
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides a base interface for an element that provides MDX expression executed against the OLAP cube.
    /// </summary>
    public interface IMdxExpression
    {
        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        string MdxExpression { get; }

        /// <summary>
        /// Rebuilds the MDX expression.
        /// </summary>
        void RebuildExpression();
    }
}