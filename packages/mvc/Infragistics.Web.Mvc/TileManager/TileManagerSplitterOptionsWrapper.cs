using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="TileManagerSplitterOptions"/> model.
    /// </summary>
    public class TileManagerSplitterOptionsWrapper
    {
        #region Properties

        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public TileManagerSplitterOptions Model { get; set; }

        #endregion

        #region Constructor

        /// <summary>
        /// TileManagerSplitterOptionsWrapper constructor.
        /// </summary>
        /// <param name="model">The model. </param>
        public TileManagerSplitterOptionsWrapper(TileManagerSplitterOptions model)
        {
            this.Model = model;
        }

        #endregion

        #region Setters

        /// <summary>
        /// <see cref="TileManagerSplitterOptions.Enabled"/>
        /// </summary>
        /// <param name="enabled"></param>
        /// <returns></returns>
        public TileManagerSplitterOptionsWrapper Enabled(bool? enabled)
        {
            this.Model.Enabled = enabled;
            return this;
        }

        /// <summary>
        /// <see cref="TileManagerSplitterOptions.Collapsible"/>
        /// </summary>
        /// <param name="collapsible"></param>
        /// <returns></returns>
        public TileManagerSplitterOptionsWrapper Collapsible(bool? collapsible)
        {
            this.Model.Collapsible = collapsible;
            return this;
        }

        /// <summary>
        /// <see cref="TileManagerSplitterOptionsWrapper.Collapsed"/>
        /// </summary>
        /// <param name="collapsed"></param>
        /// <returns></returns>
        public TileManagerSplitterOptionsWrapper Collapsed(bool? collapsed)
        {
            this.Model.Collapsed = collapsed;
            return this;
        }

        /// <summary>
        /// Sets the tile manager splitter options events <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents">The client events.</param>
        /// <returns>self</returns>
        public TileManagerSplitterOptionsWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.Model.Events.ClientEvents = clientEvents;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns></returns>
        public TileManagerSplitterOptionsWrapper AddClientEvent(string eventName, string eventHandler)
        {
            this.Model.Events.AddClientEvent(eventName, eventHandler);
            return this;
        }

        #endregion
    }
}