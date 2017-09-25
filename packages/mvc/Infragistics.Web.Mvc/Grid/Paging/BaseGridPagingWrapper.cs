using Infragistics.Web.Mvc.Grid.Paging;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid Paging object
	/// </summary>
	public abstract class BaseGridPagingWrapper<T, TOut> : LocalizationFeatureWrapper<T, TOut>
		where T : GridPaging, new()
		where TOut : BaseGridPagingWrapper<T, TOut>
	{
		#region Chained methods
        /// <summary>
        /// <see cref="GridPaging.locale"/>
        /// </summary>
        /// <param name="locale"></param>
        /// <returns></returns>
        public TOut Locale(Action<PagingLocaleBuilder<PagingLocale>> builder)
        {
            var b = new PagingLocaleBuilder<PagingLocale>();
            builder(b);
            this.f.Locale = b.Locale;
            return this as TOut;
        }
		/// <summary>
		/// <see cref="GridPaging.PageSize"/>
		/// </summary>
		/// <param name="pageSize"></param>
		/// <returns></returns>
		public TOut PageSize(int pageSize)
		{
			this.f.PageSize = pageSize;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.RecordCountKey"/>
		/// </summary>
		/// <param name="recordCountKey"></param>
		/// <returns></returns>
		public TOut RecordCountKey(string recordCountKey)
		{
			this.f.RecordCountKey = recordCountKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeUrlKey"/>
		/// </summary>
		/// <param name="pageSizeUrlKey"></param>
		/// <returns></returns>
		public TOut PageSizeUrlKey(string pageSizeUrlKey)
		{
			this.f.PageSizeUrlKey = pageSizeUrlKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageIndexUrlKey"/>
		/// </summary>
		/// <param name="pageIndexUrlKey"></param>
		/// <returns></returns>
		public TOut PageIndexUrlKey(string pageIndexUrlKey)
		{
			this.f.PageIndexUrlKey = pageIndexUrlKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.CurrentPageIndex"/>
		/// </summary>
		/// <param name="currentPageIndex"></param>
		/// <returns></returns>
		public TOut CurrentPageIndex(int currentPageIndex)
		{
			this.f.CurrentPageIndex = currentPageIndex;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.Type"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		public TOut Type(OpType type)
		{
			this.f.Type = type;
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
		/// <see cref="GridPaging.ShowPageSizeDropDown"/>
		/// </summary>
		/// <param name="showPageSizeDropDown"></param>
		/// <returns></returns>
		public TOut ShowPageSizeDropDown(bool showPageSizeDropDown)
		{
			this.f.ShowPageSizeDropDown = showPageSizeDropDown;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeDropDownLocation"/>
		/// </summary>
		/// <param name="pageSizeDropDownLocation"></param>
		/// <returns></returns>
		public TOut PageSizeDropDownLocation(string pageSizeDropDownLocation)
		{
			this.f.PageSizeDropDownLocation = pageSizeDropDownLocation;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.ShowPagerRecordsLabel"/>
		/// </summary>
		/// <param name="showPagerRecordsLabel"></param>
		/// <returns></returns>
		public TOut ShowPagerRecordsLabel(bool showPagerRecordsLabel)
		{
			this.f.ShowPagerRecordsLabel = showPagerRecordsLabel;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PrevPageLabelText"/>
		/// </summary>
		/// <param name="prevPageLabelText"></param>
		/// <returns></returns>
		public TOut PrevPageLabelText(string prevPageLabelText)
		{
			this.f.PrevPageLabelText = prevPageLabelText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.ShowFirstLastPages"/>
		/// </summary>
		/// <param name="showFirstLastPages"></param>
		/// <returns></returns>
		public TOut ShowFirstLastPages(bool showFirstLastPages)
		{
			this.f.ShowFirstLastPages = showFirstLastPages;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.ShowPrevNextPages"/>
		/// </summary>
		/// <param name="showPrevNextPages"></param>
		/// <returns></returns>
		public TOut ShowPrevNextPages(bool showPrevNextPages)
		{
			this.f.ShowPrevNextPages = showPrevNextPages;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeList"/>
		/// </summary>
		/// <param name="pageSizeList"></param>
		/// <returns></returns>
		public TOut PageSizeList(List<int> pageSizeList)
		{
			this.f.PageSizeList = pageSizeList;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageCountLimit"/>
		/// </summary>
		/// <param name="pageCountLimit"></param>
		/// <returns></returns>
		public TOut PageCountLimit(int pageCountLimit)
		{
			this.f.PageCountLimit = pageCountLimit;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.VisiblePageCount"/>
		/// </summary>
		/// <param name="visiblePageCount"></param>
		/// <returns></returns>
		public TOut VisiblePageCount(int visiblePageCount)
		{
			this.f.VisiblePageCount = visiblePageCount;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.TotalRecordsCount"/>
		/// </summary>
		/// <param name="totalRecordsCount"></param>
		/// <returns></returns>
		internal TOut TotalRecordsCount(int totalRecordsCount)
		{
			this.f.TotalRecordsCount = totalRecordsCount;
			return this as TOut;
		}
		/// <summary>
		/// dropdown width for page size and page index dropdowns
		/// </summary>
		/// <param name="defaultDropDownWidth"></param>
		/// <returns></returns>
		public TOut DefaultDropDownWidth(string defaultDropDownWidth)
		{
			this.f.DefaultDropDownWidth = defaultDropDownWidth;
			return this as TOut;
		}
		/// <summary>
		/// Enables / disables paging persistence between states
		/// </summary>
		/// <param name="persist"></param>
		/// <returns></returns>
		public TOut Persist(bool persist)
		{
			this.f.Persist = persist;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents">The client events.</param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			this.f.ClientEvents = clientEvents;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName">Name of the event.</param>
		/// <param name="eventHandler">The event handler.</param>
		/// <returns></returns>
		public TOut AddClientEvent(string eventName, string eventHandler)
		{
			this.f.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}
		#endregion //Chained methods

		#region Reference to the GridPaging object
		/// <summary>
		/// <see cref="GridPaging"/>
		/// </summary>
		public T Paging
		{
			get
			{
				return this.f;
			}
		}
		#endregion //Reference to the GridPaging object
	}
}