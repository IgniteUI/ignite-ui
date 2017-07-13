using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid RowSelectors object
	/// </summary>
	public abstract class BaseGridRowSelectorsWrapper<T, TOut>
		where T : GridRowSelectors, new()
		where TOut : BaseGridRowSelectorsWrapper<T, TOut>
	{
		#region Members
		internal T s = new T();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="GridRowSelectors.EnableRowNumbering"/>
		/// </summary>
		/// <param name="enableRowNumbering"></param>
		/// <returns></returns>
		public TOut EnableRowNumbering(bool? enableRowNumbering)
		{
			s.EnableRowNumbering = enableRowNumbering;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.EnableCheckBoxes"/>
		/// </summary>
		/// <param name="enableCheckBoxes"></param>
		/// <returns></returns>
		public TOut EnableCheckBoxes(bool? enableCheckBoxes)
		{
			s.EnableCheckBoxes = enableCheckBoxes;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.RowNumberingSeed"/>
		/// </summary>
		/// <param name="rowNumberingSeed"></param>
		/// <returns></returns>
		public TOut RowNumberingSeed(int? rowNumberingSeed)
		{
			s.RowNumberingSeed = rowNumberingSeed;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.RowSelectorsColumnWidth"/>
		/// </summary>
		/// <param name="rowSelectorsColumnWidth"></param>
		/// <returns></returns>
		public TOut RowSelectorsColumnWidth(string rowSelectorsColumnWidth)
		{
			s.RowSelectorsColumnWidth = rowSelectorsColumnWidth;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.RequireSelection"/>
		/// </summary>
		/// <param name="requireSelection"></param>
		/// <returns></returns>
		public TOut RequireSelection(bool? requireSelection)
		{
			s.RequireSelection = requireSelection;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridRowSelectors.ShowCheckBoxesOnFocus"/>
		/// </summary>
		/// <param name="showCheckBoxesOnFocus"></param>
		/// <returns></returns>
		public TOut ShowCheckBoxesOnFocus(bool? showCheckBoxesOnFocus)
		{
			s.ShowCheckBoxesOnFocus = showCheckBoxesOnFocus;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			s.ClientEvents = clientEvents;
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
			s.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			s.Inherit = inherit;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="GridRowSelectors.EnableSelectAllForPaging"/>
        /// </summary>
        /// <param name="enableSelectAllForPaging"></param>
        /// <returns></returns>
        public TOut EnableSelectAllForPaging(bool? enableSelectAllForPaging)
        {
            s.EnableSelectAllForPaging = enableSelectAllForPaging;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridRowSelectors.SelectAllForPagingTemplate"/>
        /// </summary>
        /// <param name="selectAllForPagingTemplate"></param>
        /// <returns></returns>
        public TOut SelectAllForPagingTemplate(string selectAllForPagingTemplate)
        {
            s.SelectAllForPagingTemplate = selectAllForPagingTemplate;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="GridRowSelectors.DeselectAllForPagingTemplate"/>
        /// </summary>
        /// <param name="deselectAllForPagingTemplate"></param>
        /// <returns></returns>
        public TOut DeselectAllForPagingTemplate(string deselectAllForPagingTemplate)
        {
            s.DeselectAllForPagingTemplate = deselectAllForPagingTemplate;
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
				return this.s;
			}
		}
		#endregion // Reference to GridRowSelectors

	}
}