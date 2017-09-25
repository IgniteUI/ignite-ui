namespace Infragistics.Olap
{
    using System.Collections.Generic;
    using Infragistics.Olap.Data;

    /// <summary>
    /// Provides information about the way the result is built.
    /// </summary>
    public class SwitchAxisMemberResult
    {
        /// <summary>
        /// Gets or sets the visual member related to the operation.
        /// </summary>
        public IMember TupleMember
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the execution context.
        /// </summary>
        /// <value>The execution context.</value>
        public ExecutionContext ExecutionContext
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the restriction member.
        /// </summary>
        /// <value>The restriction member.</value>
        public IFilterMember SwitchAxisFilterMember
        {
            get;
            set;
        }

        ///// <summary>
        ///// Gets or sets a value indicating whether a partial build is required.
        ///// </summary>
        ///// <value>
        ///// 	<c>true</c> if partial build is required; otherwise, <c>false</c>.
        ///// </value>
        //public bool IsBuildRequired
        //{
        //    get;
        //    set;
        //}

        /// <summary>
        /// Gets or sets a value indicating whether a member is .
        /// </summary>
        /// <value>
        /// 	<c>true</c> if partial build is required; otherwise, <c>false</c>.
        /// </value>
        public SwitchAxisMemberAction SwitchAction
        {
            get; 
            set;
        }

        public int HierarchyPositionIndex { get; set; }
    }

    /// <summary>
    /// Provides information about the operation related to <see cref="SwitchAxisMemberResult"/> when .
    /// </summary>
    public enum SwitchAxisMemberAction
    {
        /// <summary>
        /// Switching the state of a node will put it in expanded state as before that the partial <see cref="IResult"/>
        /// produced by its expansion will be added to the cache.
        /// </summary>
        CacheAndExpand,

        /// <summary>
        /// Switching the state of a node will put it in expanded state.
        /// </summary>
        Expand,

        /// <summary>
        /// Switching the state of a node will put it in collapsed state.
        /// </summary>
        Collapse
    }
}