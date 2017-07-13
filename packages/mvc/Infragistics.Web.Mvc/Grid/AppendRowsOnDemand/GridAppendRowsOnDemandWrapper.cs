#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion usings

namespace Infragistics.Web.Mvc
{
    #region GridAppendRowsOnDemandWrapper
    /// <summary>
    /// wrapper around the GridAppendRowsOnDemand class
    /// </summary>
    public class GridAppendRowsOnDemandWrapper
    {
        #region Members
        private GridAppendRowsOnDemand lod = new GridAppendRowsOnDemand();
        #endregion //Members
        #region Chained methods
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents">The client events.</param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            lod.ClientEvents = clientEvents;
            return this;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper AddClientEvent(string eventName, string eventHandler)
        {
            lod.AddClientEvent(eventName, eventHandler);
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.ChunkSize"/>
        /// </summary>
        /// <param name="chunkSize"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ChunkSize(int chunkSize)
        {
            lod.ChunkSize = chunkSize;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.ChunkIndexUrlKey"/>
        /// </summary>
        /// <param name="chunkIndexUrlKey"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ChunkIndexUrlKey(string chunkIndexUrlKey)
        {
            lod.ChunkIndexUrlKey = chunkIndexUrlKey;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.ChunkSizeUrlKey"/>
        /// </summary>
        /// <param name="chunkSizeUrlKey"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ChunkSizeUrlKey(string chunkSizeUrlKey)
        {
            lod.ChunkSizeUrlKey = chunkSizeUrlKey;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.DefaultChunkIndex"/>
        /// </summary>
        /// <param name="defaultChunkIndex"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper DefaultChunkIndex(int defaultChunkIndex)
        {
            lod.DefaultChunkIndex = defaultChunkIndex;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.CurrentChunkIndex"/>
        /// </summary>
        /// <param name="currentChunkIndex"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper CurrentChunkIndex(int currentChunkIndex)
        {
            lod.CurrentChunkIndex = currentChunkIndex;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.LoadTrigger"/>
        /// </summary>
        /// <param name="loadTrigger"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper LoadTrigger(LoadTrigger loadTrigger)
        {
            lod.LoadTrigger = loadTrigger;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.LoadMoreDataButtonText"/>
        /// </summary>
        /// <param name="text">Caption text for the button which will load more data</param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper LoadMoreDataButtonText(string text)
        {
            lod.LoadMoreDataButtonText = text;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.RecordCountKey"/>
        /// </summary>
        /// <param name="recordCountKey"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper RecordCountKey(string recordCountKey)
        {
            lod.RecordCountKey = recordCountKey;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper Type(OpType type)
        {
            lod.Type = type;
            return this;
        }
        #endregion Chained methods
        #region Reference to the GridAppendRowsOnDemand object
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand"/>
        /// </summary>
        public GridAppendRowsOnDemand AppendRowsOnDemand
        {
            get
            {
                return this.lod;
            }
        }
        #endregion //Reference to the GridAppendRowsOnDemand object
    }

    #endregion GridAppendRowsOnDemandWrapper
}