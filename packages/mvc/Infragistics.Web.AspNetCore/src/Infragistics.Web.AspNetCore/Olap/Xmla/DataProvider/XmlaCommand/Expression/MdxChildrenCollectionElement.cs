namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// MDX element which MDX expression represents its children into the context of MDX.
    /// </summary>
    public class MdxChildrenCollectionElement : MdxDimensionMember
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxChildrenCollectionElement"/> class.
        /// </summary>
        /// <param name="elementExpression">The MDX expression for this element</param>
        /// <param name="elementUniqueName">The unique name of the element.</param>
        /// <param name="memberDepth">The level depth of the member in its parent hierarchy.</param>
        /// <param name="parentHierarchyUniqueName">The hierarchy unique name.</param>
        /// <param name="parent">The parent element.</param>
        public MdxChildrenCollectionElement(string elementExpression,
            string elementUniqueName,
            int memberDepth,
            string parentHierarchyUniqueName,
            MdxDimensionMember parent) :
            base(elementExpression, elementUniqueName, memberDepth, parentHierarchyUniqueName, parent)
        {
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        /// <value>The MDX expression.</value>
        public override string MdxExpression
        {
            //WORKAROUND: instead of referring to "base.MdxExpression" we should directly call "this.SourceItemExpression"
            //as the translator does not support properties on the "base"
            get { return string.Concat(this.SourceItemExpression, ".Children"); }
        }
    }
}