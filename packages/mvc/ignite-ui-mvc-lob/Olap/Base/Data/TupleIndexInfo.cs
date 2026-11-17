using Infragistics.Olap.Core;

namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Provides an information about positioning of a tuple within <see cref="IResultAxis"/> and describes the
    /// hierarchical relations between the members particiapting in given <see cref="TupleIndexInfo"/> instance.
    /// </summary>
    public class TupleIndexInfo : PositionItemInfo<string, object> // Dictionary<object, TupleIndexInfo>
    {
        internal TupleIndexInfo(Member member, int index, int memberIndex, int positionSize) :
            base(member, index, memberIndex, positionSize)
        {
        }
        
        /// <summary>
        /// Gets the level depth of the <see cref="IMember"/> from tuple this instance is connected to.
        /// </summary>
        public int MemberLevelDepth { get { return base.PositionItemDepth; } }

        /// <summary>
        /// Gets the depth of the hierarchy this instance is related to, in the <see cref="IResultAxis"/>.
        /// </summary>
        public int HierarchyDepth { get { return base.PositionItemIndex; } }

        /// <summary>
        /// Gets the members count in a tuple.
        /// </summary>
        public int MembersCount { get { return base.PositionSize; } }
        
        public int Index
        {
            get { return this.PositionIndex; }
        }
        
        internal bool AddChildObject(ITuple tuple, int index, int membersCount, ITuple lookupTuple)
        {
            return base.AddChildObject((Tuple) tuple, index, (Tuple) lookupTuple);
        }

        protected override PositionItemInfo<string, object> CreateInstance(IHierarchicalPositionItem<string, object> positionItem, int index, int memberIndex, int positionSize)
        {
            return new TupleIndexInfo((Member)positionItem, index, memberIndex, positionSize);
        }
    }
}