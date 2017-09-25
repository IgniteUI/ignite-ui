namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Represents a <see cref="IMdxExpression"/> defined as a string.
    /// </summary>
    public class MdxConstantElement : IMdxElement
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxConstantElement"/> class.
        /// </summary>
        /// <param name="mdxExpression">The MDX expression.</param>
        public MdxConstantElement(string mdxExpression)
        {
            this.MdxExpression = mdxExpression;
        }

        /// <summary>
        /// Gets the type of this element.
        /// </summary>
        public MdxElementType ElementType
        {
            get { return MdxElementType.UserDefined; }
        }

        /// <summary>
        /// Gets the MDX expression of this element.
        /// </summary>
        public string MdxExpression { get; private set; }

        /// <summary>
        /// Rebuilds the MDX expression.
        /// </summary>
        public virtual void RebuildExpression()
        {
        }
    }
}