using Infragistics.Web.Mvc.Framework;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid RowSelectors object
	/// </summary>
	public abstract class BaseGridRowSelectorsWrapper<T, TOut> : LocalizationFeatureWrapper<T, TOut>
		where T : GridRowSelectors, new()
		where TOut : BaseGridRowSelectorsWrapper<T, TOut>
	{
		#region Chained Methods
		/// <summary>
		/// <see cref="GridRowSelectors.EnableRowNumbering"/>
		/// </summary>
		/// <param name="enableRowNumbering"></param>
		/// <returns></returns>
		public TOut EnableRowNumbering(bool? enableRowNumbering)
		{
			this.f.EnableRowNumbering = enableRowNumbering;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.EnableCheckBoxes"/>
		/// </summary>
		/// <param name="enableCheckBoxes"></param>
		/// <returns></returns>
		public TOut EnableCheckBoxes(bool? enableCheckBoxes)
		{
			this.f.EnableCheckBoxes = enableCheckBoxes;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.RowNumberingSeed"/>
		/// </summary>
		/// <param name="rowNumberingSeed"></param>
		/// <returns></returns>
		public TOut RowNumberingSeed(int? rowNumberingSeed)
		{
			this.f.RowNumberingSeed = rowNumberingSeed;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.RowSelectorsColumnWidth"/>
		/// </summary>
		/// <param name="rowSelectorsColumnWidth"></param>
		/// <returns></returns>
		public TOut RowSelectorsColumnWidth(string rowSelectorsColumnWidth)
		{
			this.f.RowSelectorsColumnWidth = rowSelectorsColumnWidth;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.RequireSelection"/>
		/// </summary>
		/// <param name="requireSelection"></param>
		/// <returns></returns>
		public TOut RequireSelection(bool? requireSelection)
		{
			this.f.RequireSelection = requireSelection;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.ShowCheckBoxesOnFocus"/>
		/// </summary>
		/// <param name="showCheckBoxesOnFocus"></param>
		/// <returns></returns>
		public TOut ShowCheckBoxesOnFocus(bool? showCheckBoxesOnFocus)
		{
			this.f.ShowCheckBoxesOnFocus = showCheckBoxesOnFocus;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			this.f.ClientEvents = clientEvents;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="eventHandler"></param>
		/// <returns></returns>
		public TOut AddClientEvent(string eventName, string eventHandler)
		{
			this.f.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			this.f.Inherit = inherit;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="GridRowSelectors.EnableSelectAllForPaging"/>
        /// </summary>
        /// <param name="enableSelectAllForPaging"></param>
        /// <returns></returns>
        public TOut EnableSelectAllForPaging(bool? enableSelectAllForPaging)
        {
			this.f.EnableSelectAllForPaging = enableSelectAllForPaging;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridRowSelectors.SelectAllForPagingTemplate"/>
        /// </summary>
        /// <param name="selectAllForPagingTemplate"></param>
        /// <returns></returns>
        public TOut SelectAllForPagingTemplate(string selectAllForPagingTemplate)
        {
			this.f.SelectAllForPagingTemplate = selectAllForPagingTemplate;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridRowSelectors.DeselectAllForPagingTemplate"/>
        /// </summary>
        /// <param name="deselectAllForPagingTemplate"></param>
        /// <returns></returns>
        public TOut DeselectAllForPagingTemplate(string deselectAllForPagingTemplate)
        {
			this.f.DeselectAllForPagingTemplate = deselectAllForPagingTemplate;
            return this as TOut;
        }
        #endregion // Chained Methods

        #region Reference to GridRowSelectors
        /// <summary>
        /// <see cref="GridRowSelectors"/>
        /// </summary>
        public T RowSelectors
		{
			get
			{
				return this.f;
			}
		}
		#endregion // Reference to GridRowSelectors

	}
}