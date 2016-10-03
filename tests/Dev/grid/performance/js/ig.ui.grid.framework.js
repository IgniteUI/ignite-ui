/*
 * Infragistics.Web.ClientUI Grid 11.1.20111.1000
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
 *
 */

 
if (typeof(jQuery) == "undefined") {
    throw new Error("The Infragistics Grid requires jQuery to be loaded");
}

(function($) {

$.widget("ui.igGrid",
{
	css: {
	"baseClass":"ui-widget",
	"gridClasses":"ui-iggrid",
	"recordClass":"ui-ig-record ui-iggrid-record",
	"recordAltClass":"ui-ig-altrecord ui-iggrid-altrecord",
	"headerClass":"ui-iggrid-header",
	"footerClass":"ui-iggrid-footer"
	},
	
	options:
	{
		width: null, // stretch to fit data
		height: null, // stretch to fit data
		rowHeight: '20px', // '0px' means - render based on CSS
		defaultColumnWidth: '100px',
		autoGenerateColumns:true,
		virtualization: false,
		rowVirtualization: false,
		columnVirtualization: false,
		columns: [], // an array of column objects (see basic.html for usage) 
		dataSource:null, // dataSource here represents just the current VIEW of data 
		dataSourceUrl:null, // web service or remote URL to pull data from 
		attachToTable: true, // if the element where we are creating the grid widget is a table, and has records, and this is true, reuse the data from the table (optionally fill the data source with this data by parsing it)
		dataFromHTML: false, // if true, the element is table, and has data, parse the data and fill it in the data source in the form of JSON 
		showHeader: true,
		showFooter: false,
		scroll: false,
		tabIndex: -1,
		theme: 'default',
		features: {}, // grid features: sorting, paging, etc. 
		// grid events (plugins events are defined separately)
		onClick: null,
		onCellClick: null,
		onKeyDown: null,
		onKeyPress: null,
		onDataBinding: null,
		onDataBound: null,
		onRendering:null,
		onRendered:null,
		onMouseDown: null,
		onMouseMove: null,
		onMouseOut: null,
		onMouseOver: null,
		onMouseUp: null
	},
	
	widget: function() {
		return this.gridElement;
	},
	// "private" variables 
	_gridData: null,
	_attachedToTable:null,
	
	_init: function()
	{

	},
	
	_setOption: function(key, value) {
		// handle new settings and update options hash
	},
	
	_create: function()
	{
		// first check if the element to which we are creating the igGrid is a table, and has records. If that is the case, do not use the dataSource that is supplied
		var rows = $(this.element[0]).find('tr');
		var localOptions = this.options;
		var gridElement = this.element[0];
		var grid = this;
		
		// fire rendering event
		if ($.isFunction(grid.options.onRendering))
		{
			grid.options.onRendering(grid, {});
		}
		
		if (this.options.virtualization || this.options.rowVirtualization || this.options.columnVirtualization)
		{
			this._createVirtualGrid();
		}
		else if (this.options.scroll == 'auto')
		{
			this._createScrollingGrid();
		}
		
		// cellpadding, cellspacing, etc.
		$(gridElement).attr('cellpadding', '0');
		$(gridElement).attr('cellspacing', '0');
		$(gridElement).attr('border', '0');
		$(gridElement).css('table-layout', 'fixed');
		
		// apply width and height
		if (!this.options.virtualization && !this.options.rowVirtualization && !this.options.columnVirtualization)
		{
			if (this.options.width && this.options.scroll ==false) $(gridElement).css('width', this.options.width);
			if (this.options.height && this.options.scroll ==false) $(gridElement).css('height', this.options.height);
		}
		
		// add theme
		if (this.options.theme != 'default')
		{
			$(gridElement).addClass(this.options.theme);
		}
		
		$(gridElement).addClass(this.css['baseClass']).addClass(this.css['gridClasses']);
		
		var dataOptions = {
			successCallback: this._renderData,
			callee:this
		};
		
		//initialize grid features and attach their event handlers
		$(this.options.features).each(function (i) {
			grid._initFeature(this[i], dataOptions);
		});
		
		// fire data binding event
		if ($.isFunction(grid.options.onDataBinding))
		{
			grid.options.onDataBinding(grid, {});
		}
		
		dataOptions = $.extend(dataOptions, this.options); 
		this._gridData = $(grid).igData(dataOptions);
		//this._gridData = $.igData(dataOptions);
		this._gridData.dataBind();	
		
		// fire data bound event
		if ($.isFunction(grid.options.onDataBound))
		{
			grid.options.onDataBound(grid, {});
		}
		
		// Binding logic for events to events
		//A.T. consider using the "Listen" approach to event delegation, instead of just jQuery's "bind", in order to avoid
		// binding event handlers to each individual cell or row 
		this.element.bind({
			click: function(event) {
				// click for the main grid element; 'event' is the browser event 
				if (event.target.nodeName=='TD') // we need to conclude if the element that was clicked is a grid cell or not. As a start this check will be enough. 
				{
					
				}
			},
			mousedown: function(event) {
				// mouse down for the main grid element ; 'event' is the browser event 
				if (event.target.nodeName=='TD')
				{
					// check if we have event handler defined for onCellClick 
					if ($.isFunction(grid.options.onCellClick))
					{
						grid.options.onCellClick(grid, {'cellX':$(event.target).data('row'), 'cellY':$(event.target).data('col'), 'cellElement':event.target});
					}
				}
			}
		});
	},
	// creates a scrolling, non-virtual grid
	_createScrollingGrid: function()
	{
		var id =  this.element[0].id+'_scroll';
		var scrollDiv = '<div id="'+ id + '"> </div>';
		
		/* no need to do that, since we can use jQuery's wrap() 
		//find the previous sibling of the grid element
		if (this.element.prev().length>0)
			this.element.prev().after(scrollDiv);
		else // find its way on the body *without* reordering anything in the original structure of elements ! 
			this.element.parent().children().first().after(scrollDiv);
		*/
		this.element.wrap(scrollDiv);
			
		$('#'+id).addClass(this.css['gridClasses']);
	//	$('#'+id).append(this.element[0]);
		if (this.options.width)  $('#'+id).css('width', this.options.width).css('overflow-x', 'auto'); else $('#'+id).css('float', 'left');
		if (this.options.height) $('#'+id).css('height', this.options.height).css('overflow-y', 'auto'); else $('#'+id).css('float', 'left');
	},
	// virtual grid implies scrolling grid 
	_createVirtualGrid:function()
	{
		/* 
		 *  // this is the general structure for virtualization when both column and row virtualization are enabled
		 *	<table border="0" cellspacing="0" cellpadding="0">
		 *		<tr>
		 *			<td><div id="#gridID_headers"></div></td>
		 *			<td></td>
		 *		</tr>
		 *			<tr>
		 *				<td><div id="#gridID_displayContainer"></td>
		 *				<td><div id="#gridID_scrollContainer"></div></td>
		 *			</tr>
		 *			<tr>
		 *			<td><div id="#gridID_horizontalScrollContainer"></div></td>
		 *			<td></td>
		 *			</tr>
		 *	</table>
		 */
		var id = this.element[0].id;
		var virtualGridMarkup = '<table border="0" cellspacing="0" cellpadding="0" id="' + id+ '_virtualContainer" ><tbody><tr><td><div id="'+id+'_headers"></div></td></tr><tr><td><div id="' 
			+ id+'_displayContainer"></td>$verticalMarkup$</tr>$horizontalMarkup$</tbody></table>';
		var verticalMarkup = '<td><div id="'+id+'_scrollContainer" style="overflow:scroll; width: ' + this._scrollbarWidth() + 'px; height:' + this.options.height +'"></div></td>';
		var horizontalMarkup = '<tr><td><div id="'+id+'_horizontalScrollContainer"></div></td></tr>';
		
		if (this.options.virtualization)  
		{
			virtualGridMarkup = virtualGridMarkup.replace('$verticalMarkup$', verticalMarkup).replace('$horizontalMarkup$', horizontalMarkup);
			
		} else if (this.options.rowVirtualization)
		{
			virtualGridMarkup = virtualGridMarkup.replace('$verticalMarkup$', verticalMarkup);
			
		} else if (this.options.columnVirtualization)
		{
			virtualGridMarkup = virtualGridMarkup.replace('$horizontalMarkup$', horizontalMarkup);
		}
		// now inject our existing grid in the place of the "displayContainer"
		this.element.wrap(virtualGridMarkup);
		$('#'+id+'_displayContainer').append(this.element[0]);
		
		// bind scroll event handlers
		var grid = this;
		if (this.options.virtualization || this.options.rowVirtualization)
		{
			$('#'+id+'_scrollContainer').bind({
				scroll: function(event) {
					grid._onVirtualVerticalScroll(event);
				}
			});
		}
		
		if (this.options.virtualization || this.options.columnVirtualization)
		{
			$('#'+id+'_horizontalScrollContainer').bind({
				scroll: function(event) {
					grid._onVirtualHorizontalScroll(event);
				}
			});
		}
		
		// set virtual container's width correctly
		$('#'+id+'_virtualContainer').width(this.options.width).css('max-width', this.options.width);
		// now create the inner scrolling containers, that will be placed inside of the scrollContainer/horizonalScrollContainer,
		// and will cause the virtual scrollbars to appear and grow according to the total records in the data source
		var scrollContainerInner = '<div style="width:1px;height:'+(this._totalRowCount*parseInt(this.options.rowHeight)) + 'px;"></div>';
		$('#'+id+'_scrollContainer').append(scrollContainerInner);
		
		var totalWidth = parseInt(this.options.defaultColumnWidth) * this.options.columns.length;

		if ((this.options.virtualization || this.options.columnVirtualization) && totalWidth > parseInt(this.options.width))
		{
			// do the same for the horizontal scrolling
			$('#'+id+'_horizontalScrollContainer').css('height', this._scrollbarWidth()+'px').css('width', this.options.width).css('maxWidth', this.options.width).css('overflow','scroll');
			var horizontalScrollContainerInner = '<div style="width:' + totalWidth + 'px;height:1px;"></div>';
			$('#'+id+'_horizontalScrollContainer').append(horizontalScrollContainerInner);
		}
		
		$('#'+id+'_displayContainer').css('height', this.options.height).css('width', this.options.width).css('maxWidth', this.options.width).css('maxHeight', this.options.height)
		.css('overflow', 'hidden');

	},
	
	_onVirtualVerticalScroll: function(event)
	{
		var id = this.element[0].id;
		var scrollContainer = $('#'+id+'_scrollContainer');
		//if (this._totalRowCount==null) this._totalRowCount = this.options.dataSource.length;
		//if (this._virtualRowCount==null) this._virtualRowCount = parseInt(this.options.height)/parseInt(this.options.rowHeight);
		this._startRowIndex = Math.round(scrollContainer.scrollTop()*this._totalRowCount/(scrollContainer[0].scrollHeight-scrollContainer[0].offsetHeight));
		if(this._startRowIndex > this._totalRowCount- this._virtualRowCount) this._startRowIndex =this._totalRowCount-this._virtualRowCount;
		
		if (Math.abs(scrollContainer.scrollTop() - this._oldScrollTop) < 5 && $.browser.mozilla && !$.browser.msie)
			return;

		this._renderVirtualRecords();
		this._oldScrollTop = scrollContainer.scrollTop();
	},
	
	_onVirtualHorizontalScroll: function(event)
	{
		var id = this.element[0].id;
		var horizontalScrollContainer = $('#'+id+'_horizontalScrollContainer');
		//if (this._totalColumnCount==null) this._totalColumnCount = this.options.columns ? this.options.columns.length : this.options.dataSource[0].length;
		//if (this._virtualColumnCount==null) this._virtualColumnCount = parseInt(this.options.width)/parseInt(this.options.defaultColumnWidth);
		this._startColIndex=Math.round(horizontalScrollContainer.scrollLeft()*this._totalColumnCount/(horizontalScrollContainer[0].scrollWidth-horizontalScrollContainer[0].offsetWidth));
		if(this._startColIndex > this._totalColumnCount-this._virtualColumnCount) this._startColIndex =this._totalColumnCount-this._virtualColumnCount;
		
		if (Math.abs(horizontalScrollContainer.scrollLeft() - this._oldScrollLeft) < 5 && $.browser.mozilla && !$.browser.msie)
			return;
			
		this._renderVirtualRecords();
		this._oldScrollLeft = horizontalScrollContainer.scrollLeft();
	},
	
	_renderData: function(data)
	{
		if (typeof(data) != 'undefined')
		{
			this.options.dataSource = data;
		}
		
		var rows = $(this.element[0]).find('tr');
		var gridElement = this.element[0];
		var grid = this;
		
		if (this.element[0].nodeName=='TABLE' && rows.length > 0 && this.options.attachToTable && this._attachedToTable)
		{
			// extract the data from the markup, store it in the data source
			if (this.options.dataFromHTML)
			{
				this.options.dataSource = [];
				$(rows).each(function (i) {		
					var record = [];
					
					$(this).children('td').each(function(j) {
						record[j] = $(this).text();
					//	$(this).data('row', i);
					//	$(this).data('col', j);
					});
					this.options.dataSource.push(record);
				});
			}
			this._attachedToTable=true;
			
		} else
		{
			// generate and render markup on the client 
			if ($(gridElement).children('tbody').length ==0)
			{
				$(gridElement).append('<tbody></tbody>');
			}
			$(this.element[0]).find('tbody').empty();
			
			this._renderHeader();
			
			if (this.options.virtualization || this.options.rowVirtualization || this.options.columnVirtualization)
			{
				this._renderVirtualRecords();
			}
			else
			{
				this._renderRecords();
			}
			
			// apply record CSS class 
			$(this.element[0]).children('tbody').addClass(this.css['recordClass']);
			
			// fire internal dataRendered event and notify all registered widgets 			
			$(this.options.features).each(function (i) {
					
					if (typeof(this[i]) == 'undefined')
						return;
						
					var featureName = 'igGrid'+this[i].name;
					grid.element.data(featureName)._dataRendered();
			});
			
			this._renderFooter();
		}
		
		// fire rendered event
		if ($.isFunction(grid.options.onRendered))
		{
			grid.options.onRendered(grid, {});
		}
	},
	
	_renderRecords: function()
	{
		var grid = this;
		$(this.options.dataSource).map( function(i) {
			grid._renderRecord(this, i);
			if (i % 2 != 0)
			{
				grid.element.children('tbody').children().last().addClass(grid.css['recordAltClass']);
			}
		});
	},
	
	_renderVirtualRecords: function()
	{
		var grid = this;
		
		if (typeof(this._startRowIndex)=='undefined') this._startRowIndex=0;
		if (typeof(this._startColIndex)=='undefined') this._startColIndex=0;
		
		if (this._virtualDom == null)
		{
			this._buildVirtualDom();
		}
		else
		{
			for(i=0;i<this._virtualRowCount;i++) 
			{
				for(j=0;j<this._virtualColumnCount;j++) 
				{
					if (this.options.columns.length >0 && !this.options.autoGenerateColumns)
					{
						this._virtualDom[i][j].innerHTML = this.options.dataSource[this._startRowIndex+i][this.options.columns[this._startColIndex+j]['dataKeyField']];
					} 
					else
					{
						this._virtualDom[i][j].innerHTML = this.options.dataSource[this._startRowIndex+i][this._startColIndex+j];
					}
				}
			}
		}
	},
	
	_buildVirtualDom: function()
	{
		this._startRowIndex =0;
		this._startColIndex=0;
		var grid=this;
		this._virtualDom = new Array();
		
		this._totalRowCount = this.options.dataSource.length;
		this._virtualRowCount = parseInt(this.options.height)/parseInt(this.options.rowHeight);
		this._totalColumnCount = this.options.columns ? this.options.columns.length : this.options.dataSource[0].length;
		this._virtualColumnCount = parseInt(this.options.width)/parseInt(this.options.defaultColumnWidth);
		
		$('#'+this.element[0].id+'_scrollContainer').children().first().css('height', this._totalRowCount*parseInt(this.options.rowHeight)+'px');

		for(i=0;i<this._virtualRowCount;i++) 
		{
			var markup = '';
			this._virtualDom[i] = new Array();
			
			for(j=0;j<this._virtualColumnCount;j++) 
			{
				if (this.options.columns.length >0 && !this.options.autoGenerateColumns)
				{
					markup += '<td>' + this.options.dataSource[i][this.options.columns[j]['dataKeyField']] + '</td>';
				} 
				else
				{
					markup += '<td>' + this.options.dataSource[i][j] +'</td>'; 
				}
			}
			// generate ID
			//var id = rowIndex+':data:';
			$(this.element[0]).children('tbody').append('<tr>'+markup+'</tr>');
			var row = $(this.element[0]).children('tbody').children().last();
			//$(row).attr('id', id);
			
			$(row).children().each(function (col) {
				$(this).data('row', i).data('col', col);
				
				// link references 
				grid._virtualDom[i][col] = this;
			});
			
			if (i % 2 != 0)
			{
				grid.element.children('tbody').children().last().addClass(grid.css['recordAltClass']);
			}
		}
	},
	
	_renderHeader: function()
	{
		if (this.options.showHeader)
		{
			var header;
			
			if (this.options.virtualization || this.options.rowVirtualization)
			{
				var grid=this;
				//append headers to the topmost table, so that they are fixed 
				var id = this.element[0].id;
				
				$('#'+id+' th').appendTo('#'+id+'_headers');
				$('#'+id+'_headers').addClass(this.css['gridClasses']);
				header = $('#'+id+'_headers');
			}
			else
			{
				var body = this.element.children('tbody');
				body.append('<tr></tr>');
				header = body.children().first();
			}

			var headerClass = this.css['headerClass'];
			// render header with the column names , if they are not defined, leave it empty 
			$(this.options.columns).map(function (i) {
				
				var markup = '<th>' + this['name'] + '</th>';
				$(header).append(markup);
				$(header).children().last().addClass(headerClass);
				$(header).children().last().data('columnIndex', i);
			});
			
		}
	},
	
	_renderFooter: function()
	{
	
	},
	
	_renderRecord: function(data, rowIndex)
	{
		// generate a Tr and append it to the table
		var markup = '';
		
		if (this.options.columns.length >0 && !this.options.autoGenerateColumns)
		{
			$(this.options.columns).map(function (colIndex) {
				markup += '<td>' + data[this['dataKeyField']] + '</td>';
			});
		} 
		else
		{
			$(data).map(function (colIndex)  {
				markup += '<td>' + eval(this) +'</td>'; 
			});
		}
		// generate ID
		//var id = rowIndex+':data:';
		$(this.element[0]).children('tbody').append('<tr>'+markup+'</tr>');
		var row = $(this.element[0]).children('tbody').children().last();
		//$(row).attr('id', id);
		
		$(row).children().each(function (i) {
			$(this).data('row', rowIndex).data('col', i);
		});
		
	},
	
	_renderCell: function(cell)
	{
	
	},
	// cross-browser calculation to check for the scrollbar width. we need this when creating the virtualization-enabled grid's layout 
	_scrollbarWidth: function()
	{
		if (!this._scrollbarWidthResolved)
		{
			var $div = $('<div />').css({ width: 50, height: 50, overflow: 'auto', position: 'absolute', top: -500, left: -500 }).prependTo('body')
			.append('<div />').find('div').css({ width: '100%', height: 100 });
			this._scrollbarWidthResolved =  50 - $div.width();
			$div.parent().remove();
		}
		return this._scrollbarWidthResolved;
	},
	
	_initFeature: function(featureObject,dataOptions)
	{
		if (!featureObject)
			return;
			
		// construct widget name
		var widget = 'igGrid'+featureObject.name;
		// construct widget options
		var widgetOptions = '{';
		for (var i in featureObject)
		{
			widgetOptions += i + ':"' + featureObject[i] + '"';
			widgetOptions +=',';
			dataOptions[i] = featureObject[i];
		}
		widgetOptions = widgetOptions.substring(0,widgetOptions.length-1);
		widgetOptions += '}';
		// instantiate widget on the grid element
		var code = '$("#'+ this.element[0].id +'").'+widget+'('+ widgetOptions + ')';
		
		// instantiate the feature (widget), and inject the grid in it 
		eval(code);
		this.element.data(widget)._injectGrid(this);
	},

	destroy: function()
	{
	
	}
});
$.extend($.ui.igGrid,{version: "1.0.0"});

}(jQuery));
