#region usings
using Infragistics.Web.Mvc.Grid.AppendRowsOnDemand;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc.Framework;

#endregion usings

namespace Infragistics.Web.Mvc
{
    #region GridAppendRowsOnDemandWrapper
    /// <summary>
    /// wrapper around the GridAppendRowsOnDemand class
    /// </summary>
    public class GridAppendRowsOnDemandWrapper : LocalizationFeatureWrapper<GridAppendRowsOnDemand, GridAppendRowsOnDemandWrapper>
    {
        #region Chained methods
        /// <summary>
        /// AppendRowsOnDemand
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper Locale(Action<AppendRowsOnDemandLocaleBuilder<AppendRowsOnDemandLocale>> builder)
        {
            var b = new AppendRowsOnDemandLocaleBuilder<AppendRowsOnDemandLocale>();
            builder(b);
            this.f.Locale = b.Locale;
            return this;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents">The client events.</param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ClientEvents(Dictionary<string, string> clientEvents)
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
        public GridAppendRowsOnDemandWrapper AddClientEvent(string eventName, string eventHandler)
        {
           this.f.AddClientEvent(eventName, eventHandler);
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.ChunkSize"/>
        /// </summary>
        /// <param name="chunkSize"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ChunkSize(int chunkSize)
        {
           this.f.ChunkSize = chunkSize;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.ChunkIndexUrlKey"/>
        /// </summary>
        /// <param name="chunkIndexUrlKey"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ChunkIndexUrlKey(string chunkIndexUrlKey)
        {
           this.f.ChunkIndexUrlKey = chunkIndexUrlKey;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.ChunkSizeUrlKey"/>
        /// </summary>
        /// <param name="chunkSizeUrlKey"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper ChunkSizeUrlKey(string chunkSizeUrlKey)
        {
           this.f.ChunkSizeUrlKey = chunkSizeUrlKey;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.DefaultChunkIndex"/>
        /// </summary>
        /// <param name="defaultChunkIndex"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper DefaultChunkIndex(int defaultChunkIndex)
        {
           this.f.DefaultChunkIndex = defaultChunkIndex;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.CurrentChunkIndex"/>
        /// </summary>
        /// <param name="currentChunkIndex"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper CurrentChunkIndex(int currentChunkIndex)
        {
           this.f.CurrentChunkIndex = currentChunkIndex;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.LoadTrigger"/>
        /// </summary>
        /// <param name="loadTrigger"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper LoadTrigger(LoadTrigger loadTrigger)
        {
           this.f.LoadTrigger = loadTrigger;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.LoadMoreDataButtonText"/>
        /// </summary>
        /// <param name="text">Caption text for the button which will load more data</param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper LoadMoreDataButtonText(string text)
        {
           this.f.LoadMoreDataButtonText = text;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.RecordCountKey"/>
        /// </summary>
        /// <param name="recordCountKey"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper RecordCountKey(string recordCountKey)
        {
           this.f.RecordCountKey = recordCountKey;
            return this;
        }
        /// <summary>
        /// <see cref="GridAppendRowsOnDemand.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper Type(OpType type)
        {
           this.f.Type = type;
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
                return this.f;
            }
        }
        #endregion //Reference to the GridAppendRowsOnDemand object
    }

    #endregion GridAppendRowsOnDemandWrapper
}