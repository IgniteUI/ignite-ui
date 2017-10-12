namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Base interface for particular MDX element.
    /// </summary>
    public interface IMdxElement : IMdxExpression
    {
        /// <summary>
        /// Gets the type of the MDX element.
        /// </summary>
        /// <value>The type of the element.</value>
        MdxElementType ElementType { get; }
    }
}