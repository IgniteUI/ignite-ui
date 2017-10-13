//using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Base interface for MDX elements./>
    /// </summary>
    public interface IMdxItemElement : IMdxElement
    {
        /// <summary>
        /// Gets the string expression of an item.
        /// </summary>
        string SourceItemExpression
        {
            get;
        }
    }
}