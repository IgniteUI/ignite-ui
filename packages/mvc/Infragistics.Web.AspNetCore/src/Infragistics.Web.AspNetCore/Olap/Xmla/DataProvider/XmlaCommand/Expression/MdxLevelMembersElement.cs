namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// MDX element which MDX expression represents its children into the context of MDX.
    /// </summary>
    public class MdxLevelMembersElement : MdxSingleElement
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxLevelMembersElement"/> class.
        /// </summary>
        /// <param name="elementExpression">The olap element item.</param>
        /// <param name="elementUniqueName">The unique name of the olap element.</param>
        /// <param name="memberDepth">The member depth.</param>
        public MdxLevelMembersElement(string elementExpression, string elementUniqueName, int memberDepth) :
            base(elementExpression, elementUniqueName, memberDepth)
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
            get { return string.Concat(this.SourceItemExpression, ".MEMBERS"); }
        }
    }
}