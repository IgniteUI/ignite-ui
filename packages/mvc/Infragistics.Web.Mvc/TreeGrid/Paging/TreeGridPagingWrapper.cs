#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
	#region TreeGridPagingWrapper
	/// <summary>
	/// wrapper around TreeGridPaging, allows for chained calls and fluent syntax
	/// </summary>
	public class TreeGridPagingWrapper : BaseGridPagingWrapper<TreeGridPaging, TreeGridPagingWrapper>
	{
		#region Chained methods

		/// <summary>
		/// Sets gets paging mode.
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public TreeGridPagingWrapper Mode(TreeGridPagingMode mode)
		{
			this.f.Mode = mode;
			return this;
		}
		/// <summary>
		/// Sets/gets context row mode.
		/// </summary>
		/// <param name="contextRowMode">The context row mode.</param>
		/// <returns></returns>
		public TreeGridPagingWrapper ContextRowMode(TreeGridPagingContextRowMode contextRowMode)
		{
			this.f.ContextRowMode = contextRowMode;
			return this;
		}
		/// <summary>
		/// Sets/gets contexts row loading text.
		/// </summary>
		/// <param name="contextRowLoadingText">The context row loading text.</param>
		/// <returns></returns>
		public TreeGridPagingWrapper ContextRowLoadingText(string contextRowLoadingText)
		{
			this.f.ContextRowLoadingText = contextRowLoadingText;
			return this;
		}
		/// <summary>
		/// Sets/gets the context row root text.
		/// </summary>
		/// <param name="contextRowRootText">The context row root text.</param>
		/// <returns></returns>
		public TreeGridPagingWrapper ContextRowRootText(string contextRowRootText)
		{
			this.f.ContextRowRootText = contextRowRootText;
			return this;
		}
		/// <summary>
		/// Sets/gets the breadcrumb key.
		/// </summary>
		/// <param name="breadcrumbKey">The breadcrumb key.</param>
		/// <returns></returns>
		public TreeGridPagingWrapper BreadcrumbKey(string breadcrumbKey)
		{
			this.f.BreadcrumbKey = breadcrumbKey;
			return this;
		}
		/// <summary>
		/// Sets/gets the breadcrumb delimiter.
		/// </summary>
		/// <param name="breadcrumbDelimiter">The breadcrumb delimiter.</param>
		/// <returns></returns>
		public TreeGridPagingWrapper BreadcrumbDelimiter(string breadcrumbDelimiter)
		{
			this.f.BreadcrumbDelimiter = breadcrumbDelimiter;
			return this;
		}
		/// <summary>
		/// Sets/gets the context row function renderer.
		/// </summary>
		/// <param name="renderContextRowFunc">The renderer context row function.</param>
		/// <returns></returns>
		public TreeGridPagingWrapper RenderContextRowFunc(string renderContextRowFunc)
		{
			this.f.RenderContextRowFunc = renderContextRowFunc;
			return this;
		}
		#endregion //Chained methods

	}
	#endregion //TreeGridPagingWrapper
}