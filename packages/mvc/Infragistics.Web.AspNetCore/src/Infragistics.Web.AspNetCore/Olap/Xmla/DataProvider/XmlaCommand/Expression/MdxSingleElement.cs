using System;
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Single MDX element which MDX expression in the context of MDX is represented by its unique name.
    /// </summary>
    public class MdxSingleElement : MdxElement
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxSingleElement"/> class.
        /// </summary>
        /// <param name="elementExpression">The MDX expression for this element</param>
        /// <param name="elementUniqueName">The unique name of the element.</param>
        /// <param name="memberDepth">The level depth of the member in its parent hierarchy.</param>
        public MdxSingleElement(string elementExpression, string elementUniqueName, int memberDepth) :
            this(elementExpression, elementUniqueName, memberDepth, MdxElementType.Member)
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxSingleElement"/> class.
        /// </summary>
        /// <param name="elementExpression">The MDX expression for this element</param>
        /// <param name="elementUniqueName">The unique name of the element.</param>
        /// <param name="memberDepth">The level depth of the member in its parent hierarchy.</param>
        /// <param name="elementType">Type of the element.</param>
        public MdxSingleElement(string elementExpression, string elementUniqueName, int memberDepth, MdxElementType elementType)
        {
            this.MemberDepth = memberDepth;
            switch (elementType)
            {
                case MdxElementType.Member:
                case MdxElementType.Calculated:
                    this.SourceItemExpression = elementExpression;
                    this.ElementUniqueName = elementUniqueName;
                    this.ElementType = elementType;
                    break;

                default:
                    throw new ArgumentException("Element type could be MdxElementType.Member or MdxElementType.Calculated", "elementType");
            }
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        public override string MdxExpression
        {
            get { return this.SourceItemExpression; }
        }

        /// <summary>
        /// Gets the unique name of this MDX element.
        /// </summary>
        public string ElementUniqueName
        {
            get;
            private set;
        }

        /// <summary>
        /// The level depth of the member in its parent hierarchy.
        /// </summary>
        public int MemberDepth { get; private set; }
    }

    /// <summary>
    /// 
    /// </summary>
    public class MdxDimensionMember : MdxSingleElement
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxChildrenCollectionElement"/> class.
        /// </summary>
        /// <param name="elementExpression">The MDX expression for this element</param>
        /// <param name="elementUniqueName">The unique name of the element.</param>
        /// <param name="memberDepth">The level depth of the member in its parent hierarchy.</param>
        /// <param name="parentHierarchyUniqueName">The hierarchy unique name.</param>
        /// <param name="parent">The parent element.</param>
        public MdxDimensionMember(
            string elementExpression, 
            string elementUniqueName,
            int memberDepth,
            string parentHierarchyUniqueName,
            MdxDimensionMember parent) : 
            base (elementExpression, elementUniqueName, memberDepth)
        {            
            this.ParentHierarchyUniqueName = parentHierarchyUniqueName;
            this.Parent = parent;
        }

        /// <summary>
        /// Gets the unique name of the parent hierarchy.
        /// </summary>
        public string ParentHierarchyUniqueName { get; private set; }

        /// <summary>
        /// Gets the parent member.
        /// </summary>
        public MdxDimensionMember Parent { get; private set; }
    }
}