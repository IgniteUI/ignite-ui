namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Base class for all elements present in MDX query.
    /// </summary>
    public abstract class MdxElement : IMdxItemElement
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxElement"/> class.
        /// </summary>
        protected MdxElement()
        {
            this.ElementType = MdxElementType.UserDefined;
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        /// <value></value>
        public abstract string MdxExpression
        {
            get;
        }

        /// <summary>
        /// Gets the type of the MDX element.
        /// </summary>
        /// <value>The type of the element.</value>
        public MdxElementType ElementType
        {
            get;
            protected set;
        }

        /// <summary>
        /// Gets the string expression of an item.
        /// </summary>
        public string SourceItemExpression
        {
            get;
            protected set;
        }

        /// <summary>
        /// Rebuilds the MDX expression.
        /// </summary>
        public virtual void RebuildExpression()
        {
        }
    }
}