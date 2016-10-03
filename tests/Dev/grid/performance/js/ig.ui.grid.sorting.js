/*
 * Infragistics.Web.ClientUI Grid Sorting 11.1.20111.1000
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

// we will define a new widget for sorting. That kind of widget is completely independent one and doesn't subclass the grid 
// it subscribes to grid events such as BodyRendering/BodyRendered, and has the grid instance (igGrid) injected into it
// for sorting the this.element[0] will be the TR hosting the <TH>s 
$.widget("ui.igGridSorting",
{
	grid: null, // the instance of the grid to which this feature is going to attach its functionality 
	
	css: {
	
	},
	
	options:
	{
		ascendingImageUrl:null,
		descendingImageUrl:null,
		ascendingImageUrlText:'',
		descendingImageUrlText:'',
		sortingMode: 'asc',
		onColumnSorting:null, 
		onColumnSorted:null,
	},
	
	_create: function()
	{
		var sorting = this;
		// bind events - we assume the <tr> holding the <th>s is already there 
		this.element.bind({
			mousedown: function(event) {
				if (event.target.nodeName=='TH')
				{
					// check if we have event handler defined for onCellClick 
					if ($.isFunction(sorting.options.onColumnSorting))
					{
						sorting.options.onColumnSorting(grid, {'columnIndex':$(event.target).data('columnIndex') });
					}
					else if (sorting.options.onColumnSorting!=null)
					{
						eval(sorting.options.onColumnSorting + '(' + this.grid + ','+  " {'columnIndex': " + $(event.target).data('columnIndex') + " })");
					}
					//TODO: check if "ing" event wasn't cancelled by the developer 
					// sort the column
					sorting._sortColumn($(event.target).data('columnIndex'));
					
					if ($.isFunction(sorting.options.onColumnSorted))
					{
						sorting.options.onColumnSorted(grid, {'columnIndex':$(event.target).data('columnIndex') });
					}
					else if (sorting.options.onColumnSorted!=null)
					{
						eval(sorting.options.onColumnSorted + '(' + this.grid + ',' +  " {'columnIndex':" + $(event.target).data('columnIndex') + " })");
					}
				}
			}
		});
	},
	
	_sortColumn: function(index)
	{

		// the magic happens here : note this is just for prototype purposes, it will be removed and refactored later on 
		var sort_by = function(field, reverse, primer){
			reverse = (reverse) ? -1 : 1;

			return function(a,b){

			   a = a[field];
			   b = b[field];

			   if (typeof(primer) != 'undefined'){
				   a = primer(a);
				   b = primer(b);
			   }

			   if (a<b) return reverse * -1;
			   if (a>b) return reverse * 1;
			   return 0;

			}
		}
		
		// sort the json, then re-render the table
		// some more magic
		this._sortState = !this._sortState;

		this.grid.options.dataSource = this.grid.options.dataSource.sort(sort_by(this.grid.options.columns[index].dataKeyField, this._sortState, (this.grid.options.columns[index].dataType == 'integer' ? parseInt : undefined)));
		
		var gridElement = this.grid.element[0];
		var tbody = $(gridElement).children('tbody');
		$(tbody).empty();
		
		this.grid._renderData(this.grid.options.dataSource);
		
		// change sorting indicator image
		if ($(tbody).children().first().children().get(index).childNodes.length == 1)
		{
			$($(tbody).children().first().children().get(index)).append('<img></img>');
		}
		//} else //just change the URL 
		//{
			$($(tbody).children().first().children().get(index)).children('img')[0].src = this._sortState ? 'http://cdn-na.infragistics.com/aspnet/20102/Styles/FeatureBrowser/images/igg_sortAsc.gif' : 'http://cdn-na.infragistics.com/aspnet/20102/Styles/FeatureBrowser/images/igg_sortDesc.gif';
		//}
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

$.extend($.ui.igGridSorting,{version: "1.0.0"});

}(jQuery));

