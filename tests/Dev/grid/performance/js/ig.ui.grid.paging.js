/*
 * Infragistics.Web.ClientUI Grid Paging 11.1.20111.1000
 *
 * Copyright (c) 2011 Infragistics Inc.
 * <Licensing info>
 *
 * http://www.infragistics.com/
 *
 * Depends on:
 *  jquery-1.4.2.js
 *	jquery.ui.core.js
 *	jquery.ui.widget.js
 *	ig.ui.grid.framework.js
 */

 
if (typeof(jQuery) == "undefined") {
    throw new Error("The Infragistics Grid requires jQuery to be loaded");
}

(function($) {

// we will define a new widget for paging. That kind of widget is completely independent one and doesn't subclass the grid 
// it subscribes to grid events such as BodyRendered, and has the grid instance (igGrid) injected into it
// for paging 
$.widget("ui.igGridPaging",
{
	grid: null, // the instance of the grid to which this feature is going to attach its functionality 
	currentPageIndex: 0,
	css: {
		"pagerClass":"ui-iggrid-pager",
		"pageLink":"ui-iggrid-pagelink",
		"pageLinkCurrent": "ui-iggrid-pagelinkcurrent"
	},
	
	options:
	{
		pageSize: 0
	},
	
	_create: function()
	{
	
	},
	
	_gotoPage: function(index)
	{
		this.grid._gridData.pageIndex(index);
		this.grid._gridData.dataBind();
	},
	
	_bindEvents: function(pagerElement)
	{
		var paging = this;
		var grid = this.grid;
		
		$(pagerElement).bind({
			mousedown: function(event) 
			{
				// page changed 
				if (event.target.nodeName=='A' && $(event.target).parent().attr('id') == grid.element[0].id+'_pager')
				{
					var newIndex = $(event.target).data('pageIndex');
					if (newIndex != paging.currentPageIndex)
					{
						// fire PageIndexChanging
						paging.currentPageIndex=newIndex;
						paging._gotoPage(newIndex);
						// apply style
						
						// fire PageIndexChanged
					}
				}
			}
		});
	},
	
	// grid event handlers
	_gridRendering: function()
	{

	},
	
	_gridRendered: function()
	{

	},
	
	_headerRendering: function()
	{

	},
	
	_headerRendered: function()
	{

	},
	
	_dataRendering: function()
	{

	},
	
	_dataRendered: function()
	{
		var id = this.grid.element[0].id;
		$('#'+id+'_pager').empty();
		// construct pager div
		var pagerHtml = '<div id="' + id +  '_pager"></div>';
		var pageLinkHtml = '<a class="$pageClass$">$page$</a>';
		var pager = null;
		
		// check if we have virtualization enabled or not
		if ($('#'+id+'_pager').length ==0 )
		{
			if (this.grid.options.virtualization || this.grid.options.rowVirtualization || this.grid.options.columnVirtualization)
			{
				// append as a last child of the 'id'_virtualContainer grid's tbody
				$('#'+id+'_virtualContainer').find('tbody').append('<tr>'+pagerHtml+'</tr>');
				pager = $('#'+id+'_pager');
				
			} else
			{
				// if the grid is scrolling, we already have a div called 'id'_scroll, if not, we have to create such a div
				if (this.grid.options.scroll!='auto') 
				{
					this.grid._createScrollingGrid();
				}
				
				var id = this.grid.element[0].id;
				var topContainerDiv = '<div id="'+ id + '_container"> </div>';
				$('#'+id+'_scroll').wrap(topContainerDiv);
				pager = $('#'+id+'_container').append(pagerHtml).children().last();
		} 
		} else 
		{
			pager = $('#'+id+'_pager');
		}
			
		// apply pager class
		pager.addClass(this.css['pagerClass']).css('width', '100%').width(this.grid.options.width).addClass(this.grid.css['gridClasses']).css('float', 'left');
		
		// get page count from the data source and render a span for each page index
		var pageCount = this.grid._gridData.pageCount();
		for(i=0;i<pageCount;i++)
		{
			var html = pageLinkHtml.replace('$page$', (i+1)).replace('$pageClass$', i==this.currentPageIndex ? this.css['pageLinkCurrent'] : this.css['pageLink']);
			pager.append(html).children().last().data('pageIndex', i);
			
		}
		
		this._bindEvents(pager);
	},
	
	destroy: function()
	{
	
	},
	
	// every grid feature widget should implement this 
	_injectGrid: function(gridInstance)
	{
		this.grid = gridInstance;
	}
	
});

$.extend($.ui.igGridPaging,{version: "1.0.0"});

}(jQuery));

