#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridMultiColumnHeadersWrapper
    /// <summary>
    /// wrapper around the grid Multi Column Headers object
    /// </summary>
    public class GridMultiColumnHeadersWrapper
    {
        #region Members
        private GridMultiColumnHeaders m = new GridMultiColumnHeaders();
        #endregion //Members

        #region Chained Methods
        /// <summary>
        /// 
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridMultiColumnHeadersWrapper Inherit(bool? inherit)
        {
            m.Inherit = inherit;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents"></param>
        /// <returns></returns>
        public GridMultiColumnHeadersWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            m.ClientEvents = clientEvents;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns></returns>
        public GridMultiColumnHeadersWrapper AddClientEvent(string eventName, string eventHandler)
        {
            m.AddClientEvent(eventName, eventHandler);
            return this;
        }
        #endregion // Chained Methods

        #region Reference to MultiColumnHeaders
        /// <summary>
        /// 
        /// </summary>
        public GridMultiColumnHeaders MultiColumns
        {
            get
            {
                return this.m;
            }
        }
        #endregion // Reference to MultiColumnHeaders
    }
    #endregion //GridMultiColumnHeadersWrapper
}