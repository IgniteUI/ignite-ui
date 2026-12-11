using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Base
{
    using System.Collections.Generic;
#if TINYCLR
    using System.IGLinq;
#else
    using System.Linq;
#endif

    /// <summary>
    /// Represents an axis in a Result 
    /// </summary>
    public class ResultAxis : IResultAxis
    {
        private static ResultAxis empty = new ResultAxis(new List<ITuple> { Tuple.Empty });

        private TupleResolver _tupleResolver;

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="ResultAxis"/> class.
        /// </summary>
        /// <param name="tuples">The tuples included in the axis.</param>
        public ResultAxis(IList<ITuple> tuples)
        {
            this.Tuples = new ReadOnlyCollection<ITuple>(tuples);
            this.MaxDepthAxis = this.CalculateMaxDepths();
        }

        #endregion

        #region Empty
        /// <summary>
        /// Gets instance of empty <see cref="ResultAxis"/> object.
        /// </summary>
        public static ResultAxis Empty
        {
            get
            {
                return empty;
            }
        }

        #endregion // Empty

        /// <summary>
        /// Gets the tuple resolver helper instance.
        /// </summary>
        public TupleResolver TupleResolver
        {
            get
            {
                if (this._tupleResolver == null)
                {
                    this._tupleResolver = new TupleResolver(this.Tuples.OfType<Tuple>(), this.MaxDepthAxis.Length);
                }

                return this._tupleResolver;
            }
        }
        
        internal ReadOnlyCollection<IAreaItemViewModel> AxisAreaItems { get; private set; }

        #region Implementation of IResultAxis

        /// <summary>
        /// Gets a ReadOnlyCollection with the tuples that are included in the result axis.
        /// </summary>
        /// <value>The tuples that are included in the result axis.</value>
        public ReadOnlyCollection<ITuple> Tuples { get; private set; }

        /// <summary>
        /// Gets information of max level depth of each hierarchy in this axis.
        /// </summary>
        /// <value>The max depth of this axis.</value>
        public int[] MaxDepthAxis { get; private set; }

        #endregion

        #region Methods

        internal void SetMembersTuple()
        {
            foreach (ITuple tuple in this.Tuples)
            {
                foreach (IMember member in tuple.Members)
                {
                    ((Member)member).Tuple = tuple;
                }
            }
        }

        internal void SetAxisAreaItems(IList<IAreaItemViewModel> areaItems)
        {
            if (areaItems.Count == this.MaxDepthAxis.Length)
            {
                this.AxisAreaItems = new ReadOnlyCollection<IAreaItemViewModel>(areaItems);
            }
        }

        /// <summary>
        /// Gets the index of the specified tuple.
        /// </summary>
        /// <param name="tuple">The tuple.</param>
        /// <returns>
        /// Index of the tuple in <see cref="Tuples"/>.
        /// </returns>
        public int GetTupleIndex(ITuple tuple)
        {            
            return this.TupleResolver.GetTupleIndex(tuple);
        }

        private int[] CalculateMaxDepths()
        {
            if (this.Tuples.Count < 1)
            {
                return new int[1];
            }

            int axisLevelsCount = this.Tuples[0].Members.Count;
            int[] maxDepthAxis = new int[axisLevelsCount];

            int totalDepth = 0;
            for (int i = 0; i < axisLevelsCount; i++)
            {
                int index = i;
                int levelDepth = (from tuple in this.Tuples select tuple.Members[index]).Max(m => m.LevelDepth) + 1;
                maxDepthAxis[i] = totalDepth + levelDepth;

                totalDepth = maxDepthAxis[i];
            }

            return maxDepthAxis;
        }

        #endregion // Methods
    }
}