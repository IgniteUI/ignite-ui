using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid.Features.Paging
{
    [HtmlTargetElement(Constants.TreeGridPagingTagHelper.ElementName, 
        ParentTag = Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Grid.Features.Paging.Constants.PagerRecordsLabelTemplateTagHelper.ElementName)]
    public class TreeGridPagingTagHelper : TreeGridPaging
    {
        #region Event Mappings
        private string _pageIndexChanging;

        /// <summary> 
        /// Event fired before the page index is changed.
        /// Return false in order to cancel page index changing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridPaging.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.currentPageIndex to get current page index.
        /// Use ui.newPageIndex to get new page index.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Paging.Constants.PagingTagHelper.PageIndexChangingEventAttributeName)]
        public string PageIndexChanging
        {
            get
            {
                return _pageIndexChanging;
            }
            set
            {
                _pageIndexChanging = value;
                ClientEvents.Add(GridPagingClientEvents.PageIndexChanging, _pageIndexChanging);
            }
        }

        private string _pageIndexChanged;

        /// <summary> 
        /// Event fired after the page index is changed, but before grid data rebinds. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridPaging.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.pageIndex to get current page index.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Paging.Constants.PagingTagHelper.PageIndexChangingEventAttributeName)]
        public string PageIndexChanged
        {
            get
            {
                return _pageIndexChanged;
            }
            set
            {
                _pageIndexChanged = value;
                ClientEvents.Add(GridPagingClientEvents.PageIndexChanged, _pageIndexChanged);
            }
        }

        private string _pageSizeChanging;

        /// <summary> 
        /// Event fired when the page size is about to be changed from the page size dropdown.
        /// Return false in order to cancel page size changing.         
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridPaging.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.currentPageSize to get current page size.
        /// Use ui.newPageSize to get new page size.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Paging.Constants.PagingTagHelper.PageIndexChangingEventAttributeName)]
        public string PageSizeChanging
        {
            get
            {
                return _pageSizeChanging;
            }
            set
            {
                _pageSizeChanging = value;
                ClientEvents.Add(GridPagingClientEvents.PageSizeChanging, _pageSizeChanging);
            }
        }

        private string _pageSizeChanged;

        /// <summary> 
        /// Event fired after the page size is changed from the page size dropdown. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridPaging.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.pageSize to get current page size.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Paging.Constants.PagingTagHelper.PageIndexChangingEventAttributeName)]
        public string PageSizeChanged
        {
            get
            {
                return _pageSizeChanged;
            }
            set
            {
                _pageSizeChanged = value;
                ClientEvents.Add(GridPagingClientEvents.PageSizeChanged, _pageSizeChanged);
            }
        }

        private string _pagerRendering;

        /// <summary> 
        /// Event fired before the pager footer is rendered (the whole area below the grid records). 
        /// Return false in order to cancel pager footer rendering.         
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridPaging.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dataSource to get reference to grid's data source.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Paging.Constants.PagingTagHelper.PageIndexChangingEventAttributeName)]
        public string PagerRendering
        {
            get
            {
                return _pagerRendering;
            }
            set
            {
                _pagerRendering = value;
                ClientEvents.Add(GridPagingClientEvents.PagerRendering, _pagerRendering);
            }
        }

        private string _pagerRendered;

        /// <summary> 
        /// Event fired after the pager footer is rendered. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridPaging.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dataSource to get reference to grid's data source.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Paging.Constants.PagingTagHelper.PageIndexChangingEventAttributeName)]
        public string PagerRendered
        {
            get
            {
                return _pagerRendered;
            }
            set
            {
                _pagerRendered = value;
                ClientEvents.Add(GridPagingClientEvents.PagerRendered, _pagerRendered);
            }
        }
        #endregion

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }
            
            context.Items.Add<GridPaging>(this);
            await output.GetChildContentAsync();

            context.Items.Get<TreeGridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
