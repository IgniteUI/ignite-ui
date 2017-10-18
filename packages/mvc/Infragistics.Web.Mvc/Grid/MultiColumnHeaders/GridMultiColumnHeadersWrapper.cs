#region usings
using Infragistics.Web.Mvc.Framework;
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
    public class GridMultiColumnHeadersWrapper : LocalizationFeatureWrapper<GridMultiColumnHeaders, GridMultiColumnHeadersWrapper>
    {
        #region Chained Methods
        /// <summary>
        /// 
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridMultiColumnHeadersWrapper Inherit(bool? inherit)
        {
           this.f.Inherit = inherit;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents"></param>
        /// <returns></returns>
        public GridMultiColumnHeadersWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.f.ClientEvents = clientEvents;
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
            this.f.AddClientEvent(eventName, eventHandler);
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
                return this.f;
            }
        }
        #endregion // Reference to MultiColumnHeaders
    }
    #endregion //GridMultiColumnHeadersWrapper
}