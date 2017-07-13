using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid Paging object
	/// </summary>
	public abstract class BaseGridPagingWrapper<T, TOut>
		where T : GridPaging, new()
		where TOut : BaseGridPagingWrapper<T, TOut>
	{
		#region Members
		internal T p = new T();
		#endregion //Members

		#region Chained methods
		/// <summary>
		/// <see cref="GridPaging.PageSize"/>
		/// </summary>
		/// <param name="pageSize"></param>
		/// <returns></returns>
		public TOut PageSize(int pageSize)
		{
			p.PageSize = pageSize;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.RecordCountKey"/>
		/// </summary>
		/// <param name="recordCountKey"></param>
		/// <returns></returns>
		public TOut RecordCountKey(string recordCountKey)
		{
			p.RecordCountKey = recordCountKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeUrlKey"/>
		/// </summary>
		/// <param name="pageSizeUrlKey"></param>
		/// <returns></returns>
		public TOut PageSizeUrlKey(string pageSizeUrlKey)
		{
			p.PageSizeUrlKey = pageSizeUrlKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageIndexUrlKey"/>
		/// </summary>
		/// <param name="pageIndexUrlKey"></param>
		/// <returns></returns>
		public TOut PageIndexUrlKey(string pageIndexUrlKey)
		{
			p.PageIndexUrlKey = pageIndexUrlKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.CurrentPageIndex"/>
		/// </summary>
		/// <param name="currentPageIndex"></param>
		/// <returns></returns>
		public TOut CurrentPageIndex(int currentPageIndex)
		{
			p.CurrentPageIndex = currentPageIndex;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.Type"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		public TOut Type(OpType type)
		{
			p.Type = type;
			return this as TOut;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			p.Inherit = inherit;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridPaging.ShowPageSizeDropDown"/>
		/// </summary>
		/// <param name="showPageSizeDropDown"></param>
		/// <returns></returns>
		public TOut ShowPageSizeDropDown(bool showPageSizeDropDown)
		{
			p.ShowPageSizeDropDown = showPageSizeDropDown;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeDropDownLabel"/>
		/// </summary>
		/// <param name="pageSizeDropDownLabel"></param>
		/// <returns></returns>
		public TOut PageSizeDropDownLabel(string pageSizeDropDownLabel)
		{
			p.PageSizeDropDownLabel = pageSizeDropDownLabel;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeDropDownTrailingLabel"/>
		/// </summary>
		/// <param name="pageSizeDropDownTrailingLabel"></param>
		/// <returns></returns>
		public TOut PageSizeDropDownTrailingLabel(string pageSizeDropDownTrailingLabel)
		{
			p.PageSizeDropDownTrailingLabel = pageSizeDropDownTrailingLabel;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeDropDownLocation"/>
		/// </summary>
		/// <param name="pageSizeDropDownLocation"></param>
		/// <returns></returns>
		public TOut PageSizeDropDownLocation(string pageSizeDropDownLocation)
		{
			p.PageSizeDropDownLocation = pageSizeDropDownLocation;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.ShowPagerRecordsLabel"/>
		/// </summary>
		/// <param name="showPagerRecordsLabel"></param>
		/// <returns></returns>
		public TOut ShowPagerRecordsLabel(bool showPagerRecordsLabel)
		{
			p.ShowPagerRecordsLabel = showPagerRecordsLabel;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PagerRecordsLabelTemplate"/>
		/// </summary>
		/// <param name="pagerRecordsLabelTemplate"></param>
		/// <returns></returns>
		public TOut PagerRecordsLabelTemplate(string pagerRecordsLabelTemplate)
		{
			p.PagerRecordsLabelTemplate = pagerRecordsLabelTemplate;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PrevPageLabelText"/>
		/// </summary>
		/// <param name="prevPageLabelText"></param>
		/// <returns></returns>
		public TOut PrevPageLabelText(string prevPageLabelText)
		{
			p.PrevPageLabelText = prevPageLabelText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.NextPageLabelText"/>
		/// </summary>
		/// <param name="nextPageLabelText"></param>
		/// <returns></returns>
		public TOut NextPageLabelText(string nextPageLabelText)
		{
			p.NextPageLabelText = nextPageLabelText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.FirstPageLabelText"/>
		/// </summary>
		/// <param name="firstPageLabelText"></param>
		/// <returns></returns>
		public TOut FirstPageLabelText(string firstPageLabelText)
		{
			p.FirstPageLabelText = firstPageLabelText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.LastPageLabelText"/>
		/// </summary>
		/// <param name="lastPageLabelText"></param>
		/// <returns></returns>
		public TOut LastPageLabelText(string lastPageLabelText)
		{
			p.LastPageLabelText = lastPageLabelText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.ShowFirstLastPages"/>
		/// </summary>
		/// <param name="showFirstLastPages"></param>
		/// <returns></returns>
		public TOut ShowFirstLastPages(bool showFirstLastPages)
		{
			p.ShowFirstLastPages = showFirstLastPages;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.ShowPrevNextPages"/>
		/// </summary>
		/// <param name="showPrevNextPages"></param>
		/// <returns></returns>
		public TOut ShowPrevNextPages(bool showPrevNextPages)
		{
			p.ShowPrevNextPages = showPrevNextPages;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.CurrentPageDropDownLeadingLabel"/>
		/// </summary>
		/// <param name="pageDropDownLeadingLabel"></param>
		/// <returns></returns>
		public TOut CurrentPageDropDownLeadingLabel(string pageDropDownLeadingLabel)
		{
			p.CurrentPageDropDownLeadingLabel = pageDropDownLeadingLabel;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.CurrentPageDropDownTrailingLabel"/>
		/// </summary>
		/// <param name="pageDropDownTrailingLabel"></param>
		/// <returns></returns>
		public TOut CurrentPageDropDownTrailingLabel(string pageDropDownTrailingLabel)
		{
			p.CurrentPageDropDownTrailingLabel = pageDropDownTrailingLabel;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.CurrentPageDropDownTooltip"/>
		/// </summary>
		/// <param name="pageDropDownTooltip"></param>
		/// <returns></returns>
		public TOut CurrentPageDropDownTooltip(string pageDropDownTooltip)
		{
			p.CurrentPageDropDownTooltip = pageDropDownTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeDropDownTooltip"/>
		/// </summary>
		/// <param name="pageSizeDropDownTooltip"></param>
		/// <returns></returns>
		public TOut PageSizeDropDownTooltip(string pageSizeDropDownTooltip)
		{
			p.PageSizeDropDownTooltip = pageSizeDropDownTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PagerRecordsLabelTooltip"/>
		/// </summary>
		/// <param name="pagerRecordsLabelTooltip"></param>
		/// <returns></returns>
		public TOut PagerRecordsLabelTooltip(string pagerRecordsLabelTooltip)
		{
			p.PagerRecordsLabelTooltip = pagerRecordsLabelTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PrevPageTooltip"/>
		/// </summary>
		/// <param name="prevPageTooltip"></param>
		/// <returns></returns>
		public TOut PrevPageTooltip(string prevPageTooltip)
		{
			p.PrevPageTooltip = prevPageTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.NextPageTooltip"/>
		/// </summary>
		/// <param name="nextPageTooltip"></param>
		/// <returns></returns>
		public TOut NextPageTooltip(string nextPageTooltip)
		{
			p.NextPageTooltip = nextPageTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.FirstPageTooltip"/>
		/// </summary>
		/// <param name="firstPageTooltip"></param>
		/// <returns></returns>
		public TOut FirstPageTooltip(string firstPageTooltip)
		{
			p.FirstPageTooltip = firstPageTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.LastPageTooltip"/>
		/// </summary>
		/// <param name="lastPageTooltip"></param>
		/// <returns></returns>
		public TOut LastPageTooltip(string lastPageTooltip)
		{
			p.LastPageTooltip = lastPageTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageTooltipFormat"/>
		/// </summary>
		/// <param name="PageTooltipFormat"></param>
		/// <returns></returns>
		public TOut PageTooltipFormat(string PageTooltipFormat)
		{
			p.PageTooltipFormat = PageTooltipFormat;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageSizeList"/>
		/// </summary>
		/// <param name="pageSizeList"></param>
		/// <returns></returns>
		public TOut PageSizeList(List<int> pageSizeList)
		{
			p.PageSizeList = pageSizeList;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.PageCountLimit"/>
		/// </summary>
		/// <param name="pageCountLimit"></param>
		/// <returns></returns>
		public TOut PageCountLimit(int pageCountLimit)
		{
			p.PageCountLimit = pageCountLimit;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.VisiblePageCount"/>
		/// </summary>
		/// <param name="visiblePageCount"></param>
		/// <returns></returns>
		public TOut VisiblePageCount(int visiblePageCount)
		{
			p.VisiblePageCount = visiblePageCount;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridPaging.TotalRecordsCount"/>
		/// </summary>
		/// <param name="totalRecordsCount"></param>
		/// <returns></returns>
		internal TOut TotalRecordsCount(int totalRecordsCount)
		{
			p.TotalRecordsCount = totalRecordsCount;
			return this as TOut;
		}
		/// <summary>
		/// dropdown width for page size and page index dropdowns
		/// </summary>
		/// <param name="defaultDropDownWidth"></param>
		/// <returns></returns>
		public TOut DefaultDropDownWidth(string defaultDropDownWidth)
		{
			p.DefaultDropDownWidth = defaultDropDownWidth;
			return this as TOut;
		}
		/// <summary>
		/// Enables / disables paging persistence between states
		/// </summary>
		/// <param name="persist"></param>
		/// <returns></returns>
		public TOut Persist(bool persist)
		{
			p.Persist = persist;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents">The client events.</param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			p.ClientEvents = clientEvents;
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
			p.AddClientEvent(eventName, eventHandler);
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
				return this.p;
			}
		}
		#endregion //Reference to the GridPaging object
	}
}