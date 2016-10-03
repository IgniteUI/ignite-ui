/*
 * Infragistics.Web.ClientUI Data Binding Plugin 11.1.20111.1000
 *
 * Copyright (c) 2011 Infragistics Inc.
 * <Licensing info>
 *
 *	paging,filtering (searching), and sorting functionality that are control-independent are also implemented here
 *	the idea of this code is to serve as a data-source abstraction layer (client-side data source control)
 *	that may well be used by all other client-side controls , such as dropdown, tree, menu, etc. 
 *
 *
 * http://www.infragistics.com/
 *
 * Depends on:
 *  jquery-1.4.2.js
 *	jquery.ui.core.js
 *	jquery.ui.widget.js
 *
 */

if (typeof(jQuery) == "undefined") {
    throw new Error("The Infragistics Data Source module requires jQuery to be loaded");
}

(function($) {
 
 // we should decide how the Data plugin should be instantiated. The first (commented) line means a dom element must be passed 
 // otherwise it's just a regular function (well, class actually :) 
    $.fn.igData = function(options) {
	//$.igData = function(options) {
	
		var defaults = {  

		};  
		
		var options = $.extend(defaults, options);  
		
		var _pageIndex=0;
		var _filterExpressions; // TBD
		var _isBound = false;
		
		this.dataBind = function ()
		{
			var ds = this;
			// check for dataSourceUrl
			if (options.dataSourceUrl!=null && !_isBound)
			{
				$.ajax({
					url: options.dataSourceUrl,
					dataType:"json",
					async: true,
					success: function(data) {
						options.dataSource = data;
					},
					complete: function()
					{
						//grid._renderData(localOptions,grid,gridElement,rows);
						options.successCallback.apply(options.callee, [ds._filterData(options.dataSource)]);
						_isBound=true;
					},
					
					error: function(req,status,error)
					{
					
					}
				});
			} else
			{
				//this._renderData(localOptions,grid,gridElement,rows);
				options.successCallback.apply(options.callee, [ds._filterData(options.dataSource)]);
			}
			
		}
		
		this._filterData = function(data)
		{
			if (options.pageSize>0)
			{
				var filteredData = [];
				var count=0;
				for(i=this.pageIndex()*options.pageSize;i < this.pageIndex()*options.pageSize+options.pageSize;i++)
					filteredData[count++] = data[i];
				
				return filteredData;
			}
			
			return data;
		}
		
		this.pageCount = function()
		{
			return options.dataSource.length/options.pageSize;
		}
		
		this.pageIndex = function(index)
		{
			if (typeof(index) == 'undefined')
				return _pageIndex;
			else
				_pageIndex=index;
		}
		
		this.each(function() {
			
		});
	 
		 return this;

	};
 
 })(jQuery);