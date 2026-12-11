namespace Infragistics.Olap.Data
{
    using System.Collections.Generic;

    /// <summary>
    /// Represents an axis in a Result 
    /// </summary>
    public class AxisNode : IAxisNode
    {
        /// <summary>
        /// Creates an instance of <see cref="AxisNode"/>.
        /// </summary>
        public AxisNode()
        {
            this.Children = new List<IAxisNode>();
        }

        #region IAxisNode Members

        /// <summary>
        /// Gets the parent node of this <see cref="IAxisNode"/>.
        /// </summary>
        public IAxisNode ParentNode
        {
            get;

            private set;
        }

        /// <summary>
        /// Gets collection of child <see cref="IAxisNode"/> items.
        /// </summary>
        public IList<IAxisNode> Children
        {
            get; 
            private set;
        }

        /// <summary>
        /// Gets the <see cref="IMember"/> which this <see cref="IAxisNode"/>
        /// </summary>
        public IMember Member
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or set the index of the <see cref="ITuple"/> that <see cref="Member"/> belongs to.
        /// </summary>
        public int TupleIndex
        {
            get;
            set;
        }

        /// <summary>
        /// Assigns the parent node for this <see cref="IAxisNode"/>.
        /// </summary>
        /// <param name="parentNode">The instance of the parent <see cref="IAxisNode"/>.</param>
        /// <param name="postOrder">Determines how this <see cref="IAxisNode"/> needs to be 
        /// added to <see cref="Children"/> collection of its parent node.</param>
        public void SetParent(IAxisNode parentNode, bool postOrder)
        {
            if (this.ParentNode != parentNode)
            {
                if (this.ParentNode != null)
                {
                    this.ParentNode.Children.Remove(this);
                }

                this.ParentNode = parentNode;

                if (postOrder)
                {
                    this.ParentNode.Children.Insert(0, this);
                }
                else
                {
                    this.ParentNode.Children.Add(this);
                }
            }
        }

        #endregion
    }
}
