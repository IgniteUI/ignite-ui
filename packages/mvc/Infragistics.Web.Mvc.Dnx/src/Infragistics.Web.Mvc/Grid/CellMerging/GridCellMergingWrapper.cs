#region usings
using System.Collections.Generic;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridCellMergingWrapper
    /// <summary>
    /// wrapper around the grid row selectors object
    /// </summary>
    public class GridCellMergingWrapper
    {
        #region Members
        private GridCellMerging m = new GridCellMerging();
        #endregion //Members

        #region Chained Methods
        /// <summary>
        /// <see cref="GridCellMerging.InitialState"/>
        /// </summary>
        /// <param name="initialState"></param>
        /// <returns></returns>
        public GridCellMergingWrapper InitialState(CellMergingInitialState? initialState)
        {
            m.InitialState = initialState;
            return this;
        }

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridCellMergingWrapper ClientEvents(Dictionary<string, string> clientEvents)
		{
			m.ClientEvents = clientEvents;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="eventHandler"></param>
		/// <returns></returns>
		public GridCellMergingWrapper AddClientEvent(string eventName, string eventHandler)
		{
			m.AddClientEvent(eventName, eventHandler);
			return this;
		}
        #endregion // Chained Methods

        #region Reference to GridCellMerging
        /// <summary>
        /// <see cref="GridCellMerging"/>
        /// </summary>
        public GridCellMerging CellMerging
        {
            get
            {
                return this.m;
            }
        }
        #endregion // Reference to GridCellMerging

        /// <summary>
        /// 
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridCellMergingWrapper Inherit(bool? inherit)
        {
            m.Inherit = inherit;
            return this;
        }

    }
    #endregion //GridCellMergingWrapper
}