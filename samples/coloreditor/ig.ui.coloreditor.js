(function($)
{
var _ctrlDragObj = null;
/* reference to igColorEditor which got mousedown event */
var _mouseDownObj = null;
/* igColorPicker */
/* that is a wrapper for igColorEditor({target}); */
$.widget('ui.igColorPicker',
{
	_create: function()
	{
		var o = this.options;
		o.target = this.element;
		if (!o.visible)
			o.visible = false;
		this._editor = $('<div/>');
		$(document.body).append(this._editor);
		this._editor.igColorEditor({props:o});
	},
	destroy: function()
	{
		$.Widget.prototype.destroy.apply(this, arguments);
		this._editor.destroy();
		return this;
	}
});
$.extend($.ui.igColorPicker,{version: '1.0.0'});
/* igColorEditor */
$.widget('ui.igColorEditor',
{
	options:
	{
		target: null,
		value: null,
		visible: null,
		draggable: null,
		showButtons: null,
		valueChange: null,
		updateTarget: null,
		visibilityChange: null,
		width: 280,
		targetProp: 'backgroundColor',
		targetEventToShow: 'dblclick',
		showToolTip: true,
		focusable: true,
		hideOnBlur: true,
		hideOnEnterEsc: true,
		gradientBackground: true,
		gradientColor: null,
		gradientEdges: 'dark',
		enableNamedColors: true,
		enableDropOnDragCtrl: true,
		closeListText: 'Close list',
		captionToolTip: 'Click to show list of named colors',
		caption: 'Cube Color Editor',
		captionTitle: '',
		okText: 'OK',
		okTitle: 'Update target and close editor',
		applyText: 'Apply',
		applyTitle: 'Update target',
		cancelText: 'Cancel',
		cancelTitle: 'Close editor',
		currentColorTitle: 'Current Color: {0}',
		newColorToolTip: 'New Color: {0}',
		oldColorToolTip: 'Old Color: {0}<p></p>Double click to set old color',
		moveLabelsBackToolTip: '<p></p>Double click to move color-labels back',
		dragColorsToolTip: 'Drag anywhere on page to compare colors',
		dragDropToolTip: '<p></p>Drag+Ctrl will set <u>{0} Color</u> of HTML element located under mouse (extra mousemove after mouseup may be required)',
		helpTitle: 'Help',
		helpText: 'Colors are defined by combination of 3 numeric values of Red, Green and Blue components in range from 0 to 255.' +
			' It means that any possible color can be represented by a <b>point inside of a cube constructed by Red, Green and Blue axes</b>.' +
			'<p />This editor shows <b>3 slices/projections, which <u>cross selected-color-point</u></b>.' +
			'<p />Selected color can be dragged by mouse within projections/grids or within axes. Keyboard navigation is supported too.' +
			'<br>2 special rows in right-bottom area allow to tune up brightness and saturation of selected color.' +
			'<p />Editor allows to <b>drag</b> a rectangle, which background/border/font is painted by selected color, <b>anywhere on page</b>.' +
			' It helps to compare selected color with a color of any area on page.' +
			'<br>If while <b>dragging</b> the <b>Ctrl</b> key is pressed, then the background/border/font color of html element' +
			' under mouse-up will be set to selected color.' +
			'<br>The <b>Ctrl+Z will undo</b> last set-color action.',
		inputID: null
	},
	_create: function()
	{
		var me = this;
		var o = me.options, elem = me.element;
		var div, grid, j, x, y, i = -1;
		if (o.props)
			for (j in o.props)
				o[j] = o.props[j];
		if (o.visible == null)
			o.visible = true;
		/* _oldCss: old style attributes which will be modified */
		_util.css(elem, me._oldCss = {width:null, height:null, position:null, marginLeft:null, marginTop:null, left:null, top:null, borderWidth:null, backgroundColor:null, display:null, visibility:null, opacity:null, filter:null});
		/* memory className to remove it on destroy */
		elem.addClass(me._myCss = 'ui-widget ui-igcoloreditor');
		/* events used by control: required to support destroy */
		me._evts =
		{
			mousedown:function(e){ me._onMouseDown(e); },
			dblclick:function(e){ me._onDbl(e); },
			mousemove:function(e){ me._onMouseMove(e, me); },
			mouseleave:function(e){ me._doToolTip(); },
			mouseover:function(e){ me._doHover(e, -1); },
			mouseout:function(e){ me._doHover(e, 0); }
		};
		if ($.browser.msie)
			me._evts['selectstart'] = _util.cancelEvt;
		/* current/new background color */
		var back = elem.css('backgroundColor');
		var width = me._width = Math.max(180, o.width);
		var height = me._height = width + ((o.target || o.showButtons) ? 48 : 28);
		elem.css({width:width + 'px', height:height + 'px'});
		if (o.target)
			elem.css({left:'0px', top:'0px'});
		if (o.target || o.draggable)
			elem.css('position', 'absolute');
		if (!o.visible)
			elem.css({display:'none', visibility:'hidden'});
		//
		me._focID = me._dragType = 0;
		me._grids = new Array();
		me._axis = new Array();
		me._thumbs = new Array();
		//
		var size = (width >> 1) - 10;
		me._cellSize = Math.floor((size - 7) / 8);
		size = me._cellSize * 8 + 7;
		var fullSize = (size + 8) * 2;
		me._size = size;
		var div1 = me._elem2 = $('<div/>');
		elem.append(div1);
		div1.css({width:width + 'px', height:height + 'px', position:'relative', fontSize:'1px'});
		/* add focus-input before _elem2 */
		var foc = null;
		if (o.focusable)
			div1.append(foc = me._foc = $('<input type="button"/>').css({left:'10px', top:'12px', opacity:0.1, position:'absolute', width:'1px', height:'1px', padding:'0px', zIndex:-1, border:'0px', outline:0}));
		//
		if (o.gradientBackground)
		{
			if (o.gradientColor)
				back = o.gradientColor;
			if (back && back.toLowerCase() == 'transparent')
				back = null;
			elem.css({borderWidth:'0px', background:'transparent'});
			me._grad = $(div1).igBackGradient({rgb:_util.toRGB(o.gradientColor = back ? back : '#C0D0E0'), lightEdges:o.gradientEdges != 'dark', width:width, height:height});
		}
		else
			o.gradientColor = back;
		var left = me._left = (3 + width - fullSize) >> 1;
		var top = me._top = 24;
		me._hovElems = new Array();
		var butW = o.showButtons, butT = ((top + 17 + size * 2) + (height - 27)) >> 1;
		if (butW !== false)
			butW = (o.target || butW) ? 52 : null;
		/* caption and buttons (elements which support 3D hover/press states */
		for (i = 0; i < 2; i++)
		{
			me._doHovElem(o.caption, i, div1, o.captionTitle, o.draggable ? 30 : 10, 3);
			me._doHovElem('?', 2 + i, div1, o.helpTitle, width - 15, 3, 13);
			if (butW)
			{
				var butL = width - butW - left * 2, txt = o.cancelText;
				if (txt)
				{
					me._doHovElem(txt, 8 + i, div1, o.cancelTitle, butL, butT, butW);
					butL -= butW;
				}
				if (txt = o.applyText)
				{
					me._doHovElem(txt, 6 + i, div1, o.applyTitle, butL, butT, butW);
					butL -= butW;
				}
				if (txt = o.okText)
					me._doHovElem(txt, 4 + i, div1, o.okTitle, butL, butT, butW);
			}
		}
		/* dragging element (left-top corner of control) */
		if (o.draggable)
			for (i = -1; i < 4; i++)
				me._dragImg(div1, i, 7, 6, 10, 1);
		/* color grids */
		var gridID = -1;
		while (++gridID < 5)
		{
			grid = new Array();
			i = gridID & 1;
			j = gridID >> 1;
			me._grids[gridID] = grid;
			if (gridID == 4) i = j = 1;
			else
			{
				div = $('<div/>');
				/* marker of container of color-cells */
				div[0]._ii = gridID;
				div1.append(div);
				div.css({width:size + 'px',height:size + 'px', position:'absolute', left:(left + i * (size + 14)) + 'px', top:(top + j * (size + 14)) + 'px'});
			}
			if (!me._div) me._div = div;
			for (y = 0; y < 8; y++)
			{
				grid[y] = new Array();
				for (x = 0; x < 8; x++)
				{
					grid[y][x] = {elem:me._doCell(div, gridID, x, y), i:gridID, x:x, y:y};
					if (gridID == 0)
					{
						if (y == 7)
						{
							me._doAxis(div, 0, x, y, false);
							if (x == 7)
							{
								me._doAxis(div, 0, x + 1, y, false);
								me._doAxis(div, 0, x + 2, y, false);
								me._doAxis(div, 1, x, y + 1, true);
								me._doAxis(div, 1, x, y + 2, true);
							}
						}
						if (x == 7)
							me._doAxis(div, 1, x, y, true);
					}
					if (gridID == 2 && x == 7)
						me._doAxis(div, 2, x, y, true, y == 7);
					if (gridID == 1 && y == 7)
						me._doAxis(div, 2, x, y, false, x == 7);
				}
				if (gridID > 2)
					break;
			}
			var thumb = me._doCell(div, gridID, 1, 0);
			thumb.css('cursor', 'move').addClass('ui-igcoloreditor-thumb');
			me._thumbs[gridID] = thumb;
			if (gridID == 0)
			{
				me._thumbs[5] = me._doThumb(div, 5);
				me._thumbs[6] = me._doThumb(div, 6);
			}
			if (gridID == 2)
				me._thumbs[8] = me._doThumb(div, 8);
			if (gridID == 1)
				me._thumbs[7] = me._doThumb(div, 7);
			if (gridID == 4)
				me._doLbl(div, size);
		}
		me.visible(null, 1);
		/* process mouse related events */
		elem.bind(me._evts);
		/* focus related events */
		if (foc) foc.focus(function(e)
		{
			me._doActive(-1, 1);
		});
		if (foc) foc.blur(function(e)
		{
			me._doActive(-1, -1);
			if (o.hideOnBlur && o.target)
				me.visible(false);
			/* close list on named colors */
			else if (me._listOn)
				me._doList();
			else if (me._helpOn)
				me._doHelp();
		});
		if (foc) foc.keyup(function(e)
		{
			me._lastKey = 0;
		});
		if (foc) foc.keydown(function(e)
		{
			if (o.disabled || me._drag)
				return;
			if (me._helpOn)
				return me._doHelp();
			/* i: marker for thumb element */
			/* 0-rg, 1-gb, 2-rb, 3-1st/upper gradient, 4-2nd/lower gradient, 5-r, 6-g, 7-b/horiz, 8-b/vert */
			var d = me._undo, k = e.keyCode, i = me._focID, x = 0, y = 0, rgb = [me._rgb[0], me._rgb[1], me._rgb[2]], kc = $.ui.keyCode;
			if (k < 13)
				return;
			_util.cancelEvt(e);
			/* undo last change of target property */
			if (k == 90 && d && e.ctrlKey)
			{
				d.targ.style[d.prop] = d.val;
				me._undo = null;
				return;
			}
			/* speed up same arrow key */
			if (!me._lastKey)
				me._lastKey = 0;
			d = 1 + Math.min(8, (me._lastKey++ >> 2) * 2);
			if (k == kc.ENTER || k == kc.ESCAPE)
			{
				/* close list of named colors */
				if (me._listOn)
					me._doList(e, (k == kc.ENTER) ? me._listHover : null);
				else if (o.hideOnEnterEsc && o.target)
				{
					if (k == kc.ENTER)
						me.update();
					me.visible(false);
				}
				return;
			}
			if (k == kc.SPACE)
			{
				/* select item in list of named colors */
				if (me._listOn)
					return me._doList(e, me._listHover);
				if ((i += e.shiftKey ? -1 : 1) < 0)
					i = 8;
				if (i > 8)
					i = 0;
				me._doActive(i);
			}
			me._keyTime = (k > 32 && k < 41) ? new Date().getTime() : 0;
			/* keys over opened list of named colors */
			if (me._listOn)
			{
				i = me._listHover;
				var nodes = me._list[0].childNodes;
				if (i)
				{
					i = i._listID;
					if (k == kc.LEFT)
						i -= me._listRows;
					else if (k == kc.RIGHT)
						i += me._listRows;
					else if (k == kc.UP)
						i--;
					else if (k == kc.DOWN)
						i++;
					else if (k == kc.HOME)
						i = 0;
					else if (k == kc.END)
						i = nodes.length - 1;
					else
						return;
				}
				if (!i)
					i = 0;
				else if (i < 0 || i >= nodes.length)
					return;
				me._doListHover(nodes[i], 1);
				return;
			}
			/* open list on named colors */
			if (e.shiftKey && o.enableNamedColors && (k == kc.UP || k == kc.DOWN))
				return me._doList();
			/* 3-1st/upper gradient, 4-2nd/lower gradient */
			if (i == 3 || i == 4)
			{
				/* 37, 39 */
				if (k != kc.LEFT && k != kc.RIGHT)
					return;
				/* fake mouse drag for gradient thumb */
				var elem = me._thumbs[i][0];
				if (!elem._key)
					elem._key = 0;
				/* get around bugs in IE */
				window.setTimeout(function()
				{
					if (me._onMove(k += elem._key - 38, 0, elem))
						elem._key = k;
				}, 0);
				return;
			}
			/* left arrow */
			if (k == kc.LEFT)
			{
				/* 0-rg, 1-gb, 2-rb, 5-r, 6-g, 7-b/horiz, 8-b/vert */
				if (i == 0 || i == 2 || i == 5)
					rgb[0] += d;
				if (i == 1 || i == 7)
					rgb[2] -= d;
			}
			/* up arrow */
			else if (k == kc.UP)
			{
				/* 0-rg, 1-gb, 2-rb, 5-r, 6-g, 7-b/horiz, 8-b/vert */
				if (i == 0 || i == 1 || i == 6)
					rgb[1] += d;
				if (i == 2 || i == 8)
					rgb[2] -= d;
			}
			/* right arrow */
			else if (k == kc.RIGHT)
			{
				/* 0-rg, 1-gb, 2-rb, 5-r, 6-g, 7-b/horiz, 8-b/vert */
				if (i == 0 || i == 2 || i == 5)
					rgb[0] -= d;
				if (i == 1 || i == 7)
					rgb[2] += d;
			}
			/* down arrow */
			else if (k == kc.DOWN)
			{
				/* 0-rg, 1-gb, 2-rb, 5-r, 6-g, 7-b/horiz, 8-b/vert */
				if (i == 0 || i == 1 || i == 6)
					rgb[1] -= d;
				if (i == 2 || i == 8)
					rgb[2] += d;
			}
			/* 33-pageUp, 34-pageDown, 35-end, 36-home */
			/* 5-r, 6-g, 7-b/horiz, 8-b/vert */
			else if (k < 37 && k > 32 && i > 4)
				rgb[Math.min(2, i - 5)] += (k < 35) ? ((k == 33) ? 16 : -16) : ((k == 35) ? -255 : 255);
			else return;
			for (i = 0; i < 3; i++)
				rgb[i] = me._fixClr(rgb[i]);
			/* get around bugs in IE */
			window.setTimeout(function()
			{
				if (!me._fillRGB(rgb, e, me._rgb))
					me._doToolTip();
			}, 0);
		});
	},
	_onDbl:function(e)
	{
		if (this._helpOn)
			return this._doHelp();
		if (this._dragType == 1 && this.options.target)
		{
			this.visible(false);
			this.update(e);
		}
		var targ = e.target;
		/* old color */
		if (targ._old)
			this._fillRGB(this._old, e);
		/* color labels and theri container */
		else if (targ._clr)
			this._moveLblBack();
	},
	_onMouseDown: function(e)
	{
		var me = this, o = this.options;
		if (!e || o.disabled || me._helpOn)
			return;
//_bug4('down:'+e.clientX+':'+e.clientY);
		var elem = e.target;
		_util.cancelEvt(e);
		me.setFocus();
		me._onMouseUp();
		me._doToolTip();
		var i = elem._id;
		if (i)
		{
			me._doHover(e, 1);
			/* named colors button */
			if (i < 3)
			{
				/* open list on named colors */
				me._doList();
				return;
			}
			if (i < 5)
			{
				/* show help */
				me._doHelp();
				return;
			}
			/* OK/Cancel buttons */
			if (i < 7 || i > 8)
				me.visible(false);
			/* OK/Apply buttons */
			if (i < 9)
				me.update(e);
			return;
		}
		/* close list on named colors */
		if (me._listOn)
			return me._doList(e, elem);
		_mouseDownObj = me;
		i = me._thumbs.length;
		while (i-- > 0)
			if (me._thumbs[i][0] == elem)
				break;
		me._dragType = 0;
		if (i < 0)
		{
			/* find if it is label which show current background/border/color */
			while (++i < 3) if (elem.parentNode == me._clr[i][0])
			{
				elem = me._clr[i][0];
				me._dragType = 2;
				break;
			}
			if (i > 2) if (elem._mark == 1)
			{
				me._moveLblBack();
				elem = me.element[0];
				me._dragType = 3;
			}
			/* 7-flag for mouse down */
			else if (i = me.rgbFromMouse(e, 7))
			{
				if (me._fillRGB(i, e))
					return;
				elem = me._thumbs[i[3]][0];
				me._dragType = 1;
			}
			else
				return;
		}
		else
			me._dragType = 1;
		$(document).bind('mouseup', me._onMouseUp);
		$(document).bind('mousemove', me._onMouseMove);
		me._docEvts = true;
		elem._key = 0;
		elem._mouseX = e.clientX;
		elem._mouseY = e.clientY;
		i = parseFloat((me._dragType == 1) ? elem.style.left : elem.style.marginLeft);
		elem._initX = elem._curX = isNaN(i) ? 0 : i;
		i = parseFloat((me._dragType == 1) ? elem.style.top : elem.style.marginTop);
		elem._initY = elem._curY = isNaN(i) ? 0 : i;
		if (me._dragType == 1)
			elem._initRGB = [me._rgb[0], me._rgb[1], me._rgb[2], me._maxRGB, me._minRGB];
		me._drag = elem;
		me._doActive(elem._i);
	},
	_doHelp: function()
	{
		var show = true, help = this._help;
		if (!help)
		{
			help = this._help = $('<div/>').addClass('ui-igcoloreditor-help');
			help[0].innerHTML = this.options.helpText;
			this._helpOn = true;
			var width = this._size * 2 + 8, height = this._height - 16;
			help._width = width;
			help._height = height;
			help.css({width:width + 'px', height:height + 'px', padding:'3px', position:'absolute', left:(this._left - 1) + 'px', top:'4px', display:'none', visibility:'hidden'});
			this._elem2.append(help);
		}
		else
			show = this._helpOn = !this._helpOn;
		if (show)
		{
			this._show(help, help._width, help._height);
			return;
		}
		this._hide(help);
	},
	/* toggle visibility of named colors list */
	_doList: function(e, elem)
	{
		var show = true, list = this._list;
		if (!list)
		{
			list = this._list = $('<div/>').addClass('ui-igcoloreditor-list');
			this._listOn = true;
			var width = this._size * 2 + 14, height = this._height - 10;
			var x, clrs = $.ui.igColorEditor.namedColors, i = 0, names = [];
			for (x in clrs)
				if (typeof x == 'string' && x.length > 2)
					names[i++] = x;
			list._width = width;
			list._height = height;
			list.css({width:width + 'px',height:height + 'px', position:'absolute', left:(this._left - 1) + 'px', top:'4px', display:'none', visibility:'hidden'});
			this._elem2.append(list);
			/* last item will be "Close list" */
			i++;
			var cols = Math.max(3, Math.floor(i * 15 / height));
			var rows = this._listRows = Math.ceil(i / cols);
			width = Math.floor(width / cols);
			height = Math.floor(height / rows);
			var widthPX = (width - 2) + 'px', heightPX = height + 'px', clrPX = (height - 2) + 'px';
			x = -1;
			for (var c = 0; c < cols; c++) for (var r = 0; r < rows; r++)
			{
				/* check for last item */
				var end = (++x > i - 2) ? (rows - r) * height : null;
				var cell = $('<div/>').addClass('ui-igcoloreditor-list-item');
				cell.css({minWidth:widthPX, width:widthPX, height:end ? end + 'px' : heightPX, position:'absolute', left:c * width + 'px', top:r * height + 'px', whiteSpace:'nowrap'});
				/* marker of container of color-cells */
				list.append(cell);
				if (!end)
					cell.append($('<span/>').css({width:clrPX, height:clrPX, display:'inline-block', margin:'1px', background:names[x]}));
				var txt = $('<span/>').css({position:'relative', top:end ? ((height >> 2) + ((end - height) >> 1)) + 'px' : '-3px'});
				cell[0].title = txt[0].innerHTML = (end ? '&nbsp;' + this.options.closeListText : _util.fixClr(names[x])) + '&nbsp;';
				cell.append(txt);
				cell[0]._list = end ? 'end' : names[x];
				cell[0]._listID = x;
				if (end)
					break;
				cell[0].title += ': ' + clrs[names[x]];
			}
		}
		else
			show = this._listOn = !this._listOn;
		if (elem && !elem._list)
			elem = elem.parentNode;
		if (show)
		{
			this._doListHover();
			this._show(list, list._width, list._height);
			return;
		}
		if (elem && !elem._list)
			elem = elem.parentNode;
		if (elem && elem._list && elem._list != 'end')
			if (this._fillRGB(elem._list, e))
				return;
		this._hide(list);
	},
	_doActive: function(i, foc)
	{
		if (!this._foc)
			return;
		if (foc)
			this._hasFocus = foc > 0;
		if (!i)
			i = 0;
		if (i < 0)
			i = this._focID;
		var thumb = this._thumbs[this._focID], css = 'ui-igcoloreditor-thumb-active';
		this._thumbs[this._focID].removeClass(css);
		if (this._hasFocus)
			this._thumbs[this._focID = i].addClass(css);
	},
	_doListHover: function(elem, over)
	{
		var old = this._listHover;
		if (!elem)
			if (!(elem = old))
				return;
		var css = 'ui-state-hover ui-igcoloreditor-list-item-hover';
		if (old)
			$(old).removeClass(css);
		if (over)
		{
			$(elem).addClass(css);
		}
		else
		{
//			$(elem).removeClass(css);
			elem = null;
		}
		this._listHover = elem;
	},
	_doHover: function(e, over)
	{
		var elem = e.target, rt = (over == 0) ? e.relatedTarget : null, key = this._keyTime;
		/* ignore mouse if action key was pressed */
		if (key && key + 10 > (new Date()).getTime())
			return;
		if (this._listOn)
		{
			/* the DIV list item has 2 SPAN children: find that DIV */
			if (elem.parentNode._list)
				elem = elem.parentNode;
			/* check if mouseout goes into same list-item */
			if (rt && (rt == this._listHover || rt.parentNode == this._listHover))
				return;
			/* hover/unhover list-item */
			if (elem._list)
				return this._doListHover(elem, over);
		}
		var i = elem ? elem._id : null;
		if (!i || elem._hov == over || _mouseDownObj)
			return;
		/* even id of hover-element: 0-caption, 2-?, 4-OK, 6-Apply, 8-Cancel */
		i = (i - 1) & 30;
		var css = 'ui-igcoloreditor-3dtext-';
		if (rt && (rt._id == i + 1 || rt._id == i + 2))
			return;
		if (!(elem = this._hovElems[i]))
			return;
		if (over)
		{
			elem.addClass(css + ((over < 0) ? 'hover' : 'pressed') + '-shadow');
			this._hovElems[i + 1].addClass(css + ((over < 0) ? 'hover' : 'pressed'));
		}
		else
		{
			elem.removeClass(css + 'hover-shadow');
			this._hovElems[i + 1].removeClass(css + 'hover');
			elem.removeClass(css + 'pressed-shadow');
			this._hovElems[i + 1].removeClass(css + 'pressed');
		}
		elem[0]._hov = this._hovElems[i + 1][0]._hov = over;
	},
	rgbFromMouse: function(e, min)
	{
		if (!e)
			return;
		var me = this;
		var elem = e.target, r = me._rgb[0], g = me._rgb[1], b = me._rgb[2];
		/* calculate offsets of mouse relative to target html element */
		var dX = e.offsetX, dY = e.offsetY, last = me._lastM;
		if (dX == null)
		{
			if (!(dX = e.layerX))
				dX = 0;
			if (!(dY = e.layerY))
				dY = 0;
		}
		/* get around bugs in IE8 for mousedown. if (min==6) it is mousemove, which is supported by IE8 */
		if (min != 7)
			me._lastM = {e:elem, x: dX, y: dY};
		else if (last && (elem.offsetWidth < dX || elem.offsetHeight < dY))
		{
			elem = last.e;
			dX = last.x;
			dY = last.y;
		}
		if (!min)
			return;
		var x = elem._x, y = elem._y;
//_bug4(elem.style.left+'+'+dX+':'+elem.style.top+'+'+dY+' xy='+elem._x+':'+elem._y+':'+elem._i+' ig='+elem._ii);
		/* _i: marker of color cell, _ii: marker of color cell container */
		var ei = elem._i, eii = elem._ii, i = me._thumbs.length;
		/* check if it is thumb element */
		while (i-- > 0)
			if (me._thumbs[i][0] == elem)
				break;
		/* do nothing for thumbs */
		if (i < 0)
		{
			if (ei == null || ei == -1)
				ei = eii;
			else if (x == null)
				ei = null;
			if (ei == null || eii == 3)
				return null;
			x = Math.min(88.5, Math.max(0, (eii != null && ei < 5) ? (88.5 * dX / ((me._cellSize + 1) * 7) - 6.3) : (x - 0.5 + dX / (me._cellSize - 1)) * 12.6));
			y = Math.min(88.5, Math.max(0, (eii != null && ei < 5) ? (88.5 * dY / ((me._cellSize + 1) * 7) - 6.3) : (y - 0.5 + dY / (me._cellSize - 1)) * 12.6));
			/* marker for color grids */
			if (ei < 3 && ei >= 0)
			{
				/* left-top or left-bottom grid */
				if (ei != 1)
					r = me._posToRGB(88.5 - x);
				/* left-top or right-top grid */
				if (ei != 2)
					g = me._posToRGB(88.5 - y);
				/* right-top or left-bottom grid */
				if (ei != 0)
					b = me._posToRGB((ei == 1) ? x : y);
			}
			/* marker for axis elements: 5-red, 6-green, 7-blue-horiz, 8-blue-vert */
			else if (ei < 9 && ei > 4)
			{
				if (ei == 5)
					r = me._posToRGB(88.5 - x);
				if (ei == 6)
					g = me._posToRGB(88.5 - y);
				if (ei == 7)
					b = me._posToRGB(x);
				if (ei == 8)
					b = me._posToRGB(y);
			}
			/* marker for 1st color gradient */
			else if (ei == 3)
			{
				/* gradient between colors */
				y = me._rgb[me._maxRGB];
				if (y == 0)
					y = r = g = b = 1;
				/* do not go to the end: it will destroy base color */
				if (min && x < min)
					x = min;
				x = me._posToRGB(x) / y;
				r = me._fixClr(r * x);
				g = me._fixClr(g * x);
				b = me._fixClr(b * x);
			}
			/* marker for 2nd color gradient */
			else if (ei == 4)
			{
				y = me._rgb[me._minRGB];
				if (y == 255)
					y = r = g = b = 254;
				/* do not go to the end: it will destroy base color */
				if (min && x + min > 88.5)
					x = 88.5 - min;
				x = (255 - me._posToRGB(x)) / (255 - y);
				r = 255 - me._fixClr((255 - r) * x);
				g = 255 - me._fixClr((255 - g) * x);
				b = 255 - me._fixClr((255 - b) * x);
			}
			else
				return null;
		}
		/* find left/top offset of mouse relative to main element */
		x = 4;
		while (elem != me._elem2[0] && x-- > 0)
		{
			dX += elem.offsetLeft;
			dY += elem.offsetTop;
			elem = elem.parentNode;
		}
		if (x < 1)
			dX = dY = 0;
		/* ei: marker of area under mouse */
		/* 0..2-color grids, 3-1st/upper color gradient, 4-2nd/lower color gradient */
		/* 5-red axis, 6-green axis, 7-blue-horiz axis, 8-blue-vert axis */
		return [r, g, b, ei, dX, dY];
	},
	_moveLblBack: function()
	{
		for(var i = 0; i < 3; i++)
			this._clr[i].css({marginTop:'0px', marginLeft:'0px'});
	},
	_fix: function(val, max)
	{
		return Math.max(0, Math.min(max, val));
	},
	_fixClr: function(rgb)
	{
		return this._fix(255, Math.floor(rgb));
	},
	_doShell: function(elem)
	{
		var shell = _util._shell;
		if (shell)
		{
			var par = shell.parentNode;
			if (par == elem)
				return;
			par.removeChild(shell);
			_util._shellOn = null;
		}
		else if (elem)
			shell = _util._shell = $('<div/>').css({position:'absolute', background:'#ffffff', width:'120px',height:'120px', marginLeft:'-50px', marginTop:'-50px', opacity:0})[0];
		if (shell && elem)
		{
			elem.insertBefore(shell, elem.firstChild);
			_util._shellOn = true;
		}
	},
	_onMouseUp: function(e)
	{
		var me = _mouseDownObj;
		if (!me)
			return;
		var elem = me ? me._drag : null;
		if (!elem)
			return;
		me._doShell();
		if (me._dragType == 2)
		{
			var x = parseInt(elem.style.marginLeft), y = parseInt(elem.style.marginTop), c = elem._clr * me._size * 0.15;
			if (x < me._size - 10 && x > -me._size - 25 && y < me._size * 0.9 - c && y > -15 - me._size * 1.3 - c)
				elem.style.marginLeft = elem.style.marginTop = '0px';
			else if (e && e.ctrlKey && !_ctrlDragObj && me.options.enableDropOnDragCtrl)
			{
				$(document).bind('mouseover', me._onMouseMove);
//_bug4('WAIT for over');
				me._dropAct = elem._clr;
				_ctrlDragObj = me;
				elem.style.marginLeft = elem.style.marginTop = '0px';
				window.setTimeout(function()
				{
					me._onMouseMove();
//_bug4('END');
				}, 1000);
			}
		}
		me._drag = null;
		if (!me._docEvts)
			return;
		$(document).unbind('mouseup', me._onMouseUp);
		if (!_ctrlDragObj)
			$(document).unbind('mousemove', me._onMouseMove);
		_mouseDownObj = null;
		me._docEvts = false;
	},
	_onMouseMove: function(e, me)
	{
		var me0 = _ctrlDragObj, targ = e ? e.target : null;
		/* implement end-drag-drop color on target element */
		/* unbind document events */
		if (me0)
		{
//_bug4('move:'+e+' doc:'+_ctrlDragObj._iframeDoc);
			var frame = _ctrlDragObj._frame;
			var i = 6, x = targ;
			while (--i > 0 && x)
				if ((x = x.parentNode) == me0._elem2[0])
					return;
			_util.cancelEvt(e);
			if (frame)
			{
				$(frame).unbind('mousemove', me0._onMouseMove);
				me0._frame = null;
			}
			else
			{
				$(document).unbind('mousemove', me0._onMouseMove);
				$(document).unbind('mouseover', me0._onMouseMove);
				/* try to find element under mouse in IFRAME */
				if (targ && targ.nodeName == 'IFRAME') try
				{
					if (!(frame = targ.contentDocument))
						if (frame = targ.contentWindow)
							frame = frame.document;
					if (me0._frame = frame)
						return $(frame).bind('mousemove', me0._onMouseMove);
				}
				catch(ex){}
			}
			_ctrlDragObj = null;
			var act = me0._dropAct;
			me0._dropAct = null;
//_bug4('over:'+e.type+':'+act+':'+v+':'+targ.nodeName+':'+targ.id);
			if (act == 1)
				act = 'backgroundColor';
			else if (act == 2)
				act = 'borderColor';
			else if (act == 3)
				act = 'color';
			else
				act = null;
			if (act && targ)
				me0._doChange(e, $(targ), act, true);
			return;
		}
		if (!e)
			return;
		var md = _mouseDownObj;
		var elem = md ? md._drag : null;
		if (!elem)
		{
			elem = targ;
			if (elem && !elem.unselectable)
				elem.unselectable = 'on';
			if (me && me._doToolTip(e))
				this.rgbFromMouse(e);
			return;
		}
		_util.cancelEvt(e);
//me._onMove(e.clientX - elem._mouseX, e.clientY - elem._mouseY);
		/* use another thread to get around IE locks/bugs */
		var dX = e.clientX - elem._mouseX, dY = e.clientY - elem._mouseY;
		if (md._dragType == 1)
			window.setTimeout(function(){md._onMove(dX, dY, elem);}, 0);
		else
			md._onMove(dX, dY, elem);
	},
	_onMove: function(dX, dY, elem)
	{
		var me = this;
//_bug4('move:'+elem+':'+dX+':'+dY+':'+me._dragType);
		if (!elem)
			return;
		if (me._dragType > 1)
		{
			/* may happen due to setTimeout on mousemove after mouseup */
			if (!me._drag)
				return;
			me._doShell(elem);
			elem.style.marginLeft = (elem._initX + dX) + 'px';
			elem.style.marginTop = (elem._initY + dY) + 'px';
			return;
		}
		var rgb = [me._rgb[0], me._rgb[1], me._rgb[2]];
		var width = me._div[0].offsetWidth, height = me._div[0].offsetHeight;
		dX = elem._initX + dX * 100 / width;
		if (dX < 0) dX = 0;
		if (dX > 88) dX = 88;
		dY = elem._initY + dY * 100 / height;
		if (dY < 0) dY = 0;
		if (dY > 88) dY = 88;
		if (dX == elem._curX && dY == elem._curY)
			return;
		var id = elem._i;
		if (dX != elem._curX)
		{
			elem._curX = dX;
			if (id == 0 || id == 2 || id == 5)
				rgb[0] = 255 - me._posToRGB(dX);
			if (id == 1 || id == 7)
				rgb[2] = me._posToRGB(dX);
			if (id == 3)
			{
				/* do not go to the end: it will destroy base color */
				if (dX < 8 && dX < elem._initX)
					return;
				dY = elem._initRGB[elem._initRGB[3]];
				if (dY == 0)
					dY = elem._initRGB[0] = elem._initRGB[1] = elem._initRGB[2] = 1;
				dX = me._posToRGB(dX) / dY;
				for (var i = 0; i < 3; i++)
					rgb[i] = this._fixClr(Math.floor(elem._initRGB[i] * dX));
			}
			if (id == 4)
			{
				/* do not go to the end: it will destroy base color */
				if (dX > 82 && dX > elem._initX)
					return;
				dY = elem._initRGB[elem._initRGB[4]];
				if (dY == 255)
					dY = elem._initRGB[0] = elem._initRGB[1] = elem._initRGB[2] = 254;
				dX = (255 - me._posToRGB(dX)) / (255 - dY);
				for (var i = 0; i < 3; i++)
					rgb[i] = me._fixClr(255 - Math.floor((255 - elem._initRGB[i]) * dX));
			}
		}
		if (dY != elem._curY)
		{
			elem._curY = dY;
			if (id == 0 || id == 1 || id == 6)
				rgb[1] = 255 - me._posToRGB(dY);
			if (id == 2 || id == 8)
				rgb[2] = me._posToRGB(dY);
		}
		me._fillRGB(rgb, {type:'mousemove', target:elem});
		return true;
	},
	_doToolTip: function(e)
	{
		var o = this.options;
		if (!o.showToolTip)
			return 1;
		var rgb = null, elem = e ? e.target : null;
		var id = elem ? elem._id : null;
		if (id)
		{
			/* do not use tool tips for buttons, only caption */
			if (id > 2)
				return 1;
			rgb = o.captionToolTip;
		}
		/* drag background/border/font: calculate offsets */
		else if (elem && (id = elem._mark) != null)
		{
			if (++id < 3)
				id = null;
			else
			{
				rgb = o.dragColorsToolTip;
				if (o.enableDropOnDragCtrl)
					rgb += o.dragDropToolTip;
				if (rgb.indexOf('{0}') >= 0)
					rgb = rgb.replace('{0}', (id == 3) ? 'Background' : ((id == 4) ? 'Border' : 'Font'));
			}
		}
		/* mouse move within color labels */
		else if(e && elem && (elem._clr || elem._old))
		{
			/* flag for color labels */
			id = 10;
			var i = -1, clr = '';
			/* old color label */
			if (elem._old)
			{
				rgb = o.oldColorToolTip;//.replace('{0}', _util.fixClr(this._old));
				clr = _util.fixClr(this._old);
			}
			/* new color labels */
			else
			{
				rgb = o.newColorToolTip;
				while (++i < 3)
				{
					clr = this._clr[i][0].style;
					if (clr.marginLeft != '0px' || clr.marginTop != '0px')
					{
						rgb += o.moveLabelsBackToolTip;
						break;
					}
				}
				if ((clr = this._rgbStr) == null)
					clr = _util.toClr(this._rgb);
				else
					clr = _util.fixClr(clr);
			}
			if (!clr)
				clr = '""';
			rgb = rgb.replace('{0}', clr);
		}
		var tt = this._tt;
		/* color grids, etc. */
		if (!rgb && e)
		{
			/* 6-flag for mousemove */
			/* rgb[0]-red, rgb[1]-green, rgb[2]-blue, rgb[3]-marker of element, rgb[4]-left of mouse, rgb[5]-top of mouse */
			rgb = this.rgbFromMouse(e, 6);
			/* (rgb[4]==0) is invalid: no tooltip */
			if (rgb && rgb[4] == 0)
				rgb = null;
		}
		if (!tt)
		{
			if (!rgb)
				return 1;
			tt = this._tt = $('<div/>').addClass('ui-igcoloreditor-tooltip');
			this._elem2.append(tt);
			tt.fadeOut(1);
		}
		/* offsets of tool tip */
		var min = '', left = 2, top = 23, capCss = 'ui-igcoloreditor-text-tooltip';
		/* tool tip for caption */
		if (id)
		{
			/* caption: no calculations for top */
			if (id < 3)
				left = 10;
			/* drag background/border/font: calculate offsets */
			else
			{
				min = '170px';
				while (elem && elem != this._elem2[0])
				{
					left += elem.offsetLeft;
					top += elem.offsetTop;
					elem = elem.parentNode;
				}
			}
			if (!elem)
				left = top = 23;
			/* adjust for mouse point within color labels */
			if(id == 10)
			{
				var dX = e.offsetX, dY = e.offsetY;
				if (dX == null)
				{
					if (!(dX = e.layerX))
						dX = 0;
					if (!(dY = e.layerY))
						dY = 0;
				}
				left += dX;
				top += dY;
			}
			tt.addClass(capCss);
			tt[0].innerHTML = rgb;
		}
		/* tool tip for color-areas */
		else if (rgb)
		{
			/* rgb[4]-left of mouse, rgb[5]-top of mouse */
			left += rgb[4];
			top += rgb[5];
			tt.removeClass(capCss);
			/* rgb[3]-marker of area under mouse */
			/* 0..2-color grids, 3-1st/upper color gradient, 4-2nd/lower color gradient */
			/* 5-red axis, 6-green axis, 7-blue-horiz axis, 8-blue-vert axis */
			id = rgb[3];
			var txt = '';
			if (id < 6)
				/* rgb[0]-red, rgb[1]-green, rgb[2]-blue */
				txt = this._clrTxt(rgb[0], 'red', id < 5);
			if (id == 6 || id < 5)
				txt += this._clrTxt(rgb[1], 'green', id < 5);
			if (id > 6 || id < 5)
				txt += this._clrTxt(rgb[2], 'blue', id < 5);
			if (id < 5)
				txt += _util.toClr(rgb);
			tt[0].innerHTML = txt;
		}
		else if (!this._tipOn)
			return;
		if (rgb)
			tt.css({marginLeft:left + 'px', marginTop:top + 'px', minWidth:min});
		rgb = !!rgb;
		if (this._tipOn == rgb)
			return;
		this._tipOn = rgb;
		tt.stop(true, true);
		if (rgb)
			tt.fadeIn(600);
		else
			tt.fadeOut(10);
	},
	_clrTxt: function(val, clr, br)
	{
		return '<span style="color:' + clr + '">' + val + '</span>' + (br ? '<br>' : '');
	},
	_initOld: function(init)
	{
		var o = this.options;
		var old = init ? o.value : null;
		var targ = this._findTarget(), css = o.targetProp;
		var id = (init && old == null) ? o.inputID : null;
		if (id)
		{
			var inp = $('input[name=' + id + ']');
			if (inp.length == 0)
				inp = $('#' + id);
			id = inp[0] ? inp[0].value : null;
			if (id != null && id.length > 0)
				old = id;
		}
		if (old == null && targ && css)
			old = targ.css(css == 'background' ? 'backgroundColor' : css);
		if (!old)
			old = '';
		this._rgb = _util.toRGB(old);
		if (old.indexOf('(') >= 0 || old.indexOf(',') >= 0)
			old = _util.toClr(this._rgb);
		this._rgbStr = this._old = old;
	},
	_dragImg: function(div, i, shift, top, height, mark)
	{
		var elem = $('<div/>'), h = Math.min(10, height);
		if (i < 0)
		{
			h += 4;
			top--;
		}
		elem.css({fontSize:'1px', position:'absolute', cursor:'move', height:h + 'px', top:top + 'px'});
		if (i >= 0)
			elem.css({left:(shift + i * 5 + 1) + 'px', background:'#B0B0B0', borderRight:'1px solid #808080', borderLeft:'1px solid #D0D0D0', borderTop:'1px solid #D0D0D0', borderBottom:'1px solid #909090', width:'1px'});
		else
			elem.css({left:(shift - 1) + 'px', width:((mark == 1) ? 21 : 16) + 'px', background:'#B0B0B0', opacity:0.6});
		div.append(elem);
		elem[0]._mark = mark;
	},
	_doHovElem: function(val, id, elem, title, left, top, width)
	{
		var but = $('<div/>').addClass('ui-igcoloreditor-3dtext').css({top:top + 'px', left:left + 'px', overflow:'hidden'});
		if (width)
			but.css('width', width + 'px');
		elem.append(but);
		if ((id & 1) == 0)
			but.addClass('ui-igcoloreditor-3dtext-shadow');
		/* buttons */
		but.css((id > 3) ? {textAlign:'center'} : {border:'0px', background:'none'});
		this._hovElems[id] = but;
		but = but[0];
		but._left = left;
		but._top = top;
		/* marker for element which has mouseover behavior */
		but._id = id + 1;
		if (title)
			but.title = title;
		but.innerHTML = val;
	},
	_doLbl: function(div, size)
	{
		var i, bot = size - 17, top = this._cellSize * 2 + 13, gap = (this._cellSize >> 2) - 1;
		var width = size - gap - 4, height = bot - top - gap - 1;
		var lbl = this._lbl = $('<div/>');
		div.append(lbl);
		lbl.css({left:'2px', top:bot + 'px', width:width + 'px', textAlign:'center', height:'13px', paddingTop:'2px', fontSize:'10px', lineHeight:'10px', overflow:'hidden', position:'absolute', background:'#f0f0f0', border:'1px solid #808080'});
		//
		var clrPan = $('<div/>');
		div.append(clrPan);
		/* marker for container of color labels */
		clrPan[0]._clr = 5;
		clrPan.css({left:'2px', top:top + 'px', width:width + 'px', height:height + 'px', position:'absolute', border:'1px solid #808080'});
		//
		height -= gap * 2;
		width -= gap * 2;
		var clr = this._clr = new Array();
		clr[0] = $('<div/>');
		clr[0].css({left:gap + 'px', top:gap + 'px', width:width + 'px', height:height + 'px', position:'absolute'});
		clrPan.append(clr[0]);
		/* marker for background color label */
		clr[0][0]._clr = 1;
		height = Math.floor(height / 3);
		for (i = -1; i < 3; i++)
			this._dragImg(clr[0], i, 2, 1, height - 4, 2);
		//
		this._clrOld = $('<div/>').css({marginLeft:'35%', width:'30%', height:'100%'});
		clr[0].append(this._clrOld);
		/* marker for old color label */
		this._clrOld[0]._old = 1;
		//
		clr[1] = $('<div/>');
		clr[1].css({left:gap + 'px', top:height + 'px', width:(width - 2) + 'px', height:height + 'px', position:'absolute', border:'1px solid'});
		clrPan.append(clr[1]);
		/* marker for border color label */
		clr[1][0]._clr = 2;
		for (i = -1; i < 3; i++)
			this._dragImg(clr[1], i, 1, 1, height - 4, 3);
		//
		clr[2] = $('<div/>');
		clr[2].css({left:gap + 'px', top:height * 2 + 'px', width:width + 'px', height:height + 'px', position:'absolute', lineHeight:height + 'px', fontSize:'11px', textAlign:'center'});
		clr[2][0].innerHTML = 'Aa<b>Aa</b>';
		clrPan.append(clr[2]);
		/* marker for font color label */
		clr[2][0]._clr = 3;
		for (i = -1; i < 3; i++)
			this._dragImg(clr[2], i, 2, 2, height - 4, 4);
	},
	_doCell: function(div, gridID, x, y)
	{
		var elem = $('<div/>'), cs = this._cellSize;
		div.append(elem);
		/* marker of color-cells */
		elem[0]._i = gridID;
		/* location of color-cells */
		elem[0]._x = x;
		elem[0]._y = y;
		var top = y * (cs + 1), left = x * (cs + 1), width = cs;
		if (gridID > 2)
		{
			top += (gridID == 3) ? 3 : cs + 7;
			if (x == 0)
				left += 3;
			if (x == 0 || x == 7)
				width -= 3;
			elem[0].style.borderRight = '1px solid ' + this.options.gradientColor;
		}
		elem.css({top:top + 'px', left:left + 'px', position:'absolute', width:width + 'px', height:cs + 'px'});
		return elem;
	},
	_doAxis: function(div, rgb, x, y, vert, noLen)
	{
		var elem = this._doCell(div, -1, x, y), cs = this._cellSize + 2;
		elem.css(vert ? {width:'6px', marginLeft:(cs + 2) + 'px'} : {height:'6px', marginTop:(cs + 2) + 'px'});
		if (!noLen)
			elem.css(vert ? 'height' : 'width', cs + 'px');
		var r = 0, g = 0, b = 0;
		if (rgb == 0)
			r = 255 - x * 36.43;
		if (rgb == 1)
			g = 255 - y * 36.43;
		if (rgb == 2)
		{
			b = (vert ? y : x) * 36.43;
			/* marker for axis elements: 5-red, 6-green, 7-blue-horiz, 8-blue-vert */
			if (vert)
				rgb++;
		}
		/* marker for axis elements: 5-red, 6-green, 7-blue-horiz, 8-blue-vert */
		elem[0]._ii = 5 + rgb;
		elem.css('background', _util.toClr(r, g, b));
	},
	_doThumb: function(div, id)
	{
		var css = 'ui-igcoloreditor-thumb';
		var elem = $('<div/>').addClass(css + '-axis ' + css);
		div.append(elem);
		var bdr = parseInt(elem.css('borderWidth'));
		if (!bdr || isNaN(bdr))
			bdr = 1;
		/* marker for thumb element */
		/* 0-rg, 1-gb, 2-rb, 3-1st/upper gradient, 4-2nd/lower gradient, 5-r, 6-g, 7-b/horiz, 8-b/vert */
		elem[0]._i = id;
		var top = 0, left = 0, width = 5, height = 5;
		var margin = (((this._cellSize - width) >> 1) - 1) + 'px';
		var r = 30, g = 30, b = 30;
		if (id == 5 || id == 7)
		{
			top = this._size + 1;
			height = (id == 5) ? (13 - bdr) : 9;
			elem.css({marginLeft:margin, cursor:'E-resize'});
			if (id == 5) r = 200;
			else b = 200;
		}
		else
		{
			left = this._size + 1;
			elem.css({marginTop:margin, cursor:'N-resize'});
			width = (id == 6) ? (13 - bdr) : 9;
			if (id == 6) g = 150;
			else b = 200;
		}
		elem.css({top:top + 'px', left:left + 'px', position:'absolute', borderColor:_util.toClr(r, g, b), background:_util.toClr(r + 50, g + 50, b + 50), width:width + 'px', height:height + 'px'});
		return elem;
	},
	_rgbToPos: function(rgb, invert)
	{
		rgb = this._rgb[rgb] / 2.55;
		if (invert)
			if ((rgb = 100 - rgb) < 0)
				rgb = 0;
		rgb = '' + rgb * 0.885;
		if (rgb.length > 5)
			rgb = rgb.substring(0, 5);
		return rgb + '%';
	},
	_posToRGB: function(pos, invert)
	{
		return Math.floor(this._fixClr(pos / 0.875 * 2.55));
	},
	_fillRGB: function(rgb, e, old)
	{
		var i, str = null, val = rgb;
		if (rgb.substring)
			rgb = _util.toRGB(str = rgb);
		else
			val = _util.toClr(rgb);
		if (old)
			old = old[0] == rgb[0] && old[1] == rgb[1] && old[2] == rgb[2];
		if (e) if (old || !this._trigger('valueChange', e, {value: val, oldValue: this.value()}))
			return true;
		if (i = this.options.inputID)
		{
			var inp = $('input[name=' + i + ']');
			if (inp.length == 0)
				inp = $('#' + i);
			inp.val(val);
		}
		this._rgbStr = str;
		this._rgb = rgb;
		var x, y, j, grid, gridID = -1;
		while (++gridID < 5)
		{
			i = gridID & 1;
			j = gridID >> 1;
			if (gridID == 4) i = j = 1;
			if (this._drag && this._drag._i == gridID && gridID < 3)
				continue;
			grid = this._grids[gridID];
			for (y = 0; y < 8; y++)
			{
				for (x = 0; x < 8; x++)
				{
					var cell = grid[y][x];
					var elem = cell.elem;
					var r = rgb[0], g = rgb[1], b = rgb[2];
					if (i == 0)
						r = 255 - x * 36.43;
					if (j == 0)
					{
						g = 255 - y * 36.43;
						if (i == 1)
							b = x * 36.43;
					}
					else if (i == 0)
						b = y * 36.43;
					if (gridID == 3)
					{
						if (r == 0 && g == 0 && b == 0)
							r = g = b = 1;
						if (y == 0 && x == 0)
						{
							this._maxRGB = 0;
							this._maxVal = r;
							if (this._maxVal < g)
							{
								this._maxVal = g;
								this._maxRGB = 1;
							}
							if (this._maxVal < b)
							{
								this._maxVal = b;
								this._maxRGB = 2;
							}
							this._maxVal = 1 / (this._maxVal / 255) / 8;
						}
						r *= x * this._maxVal;
						g *= x * this._maxVal;
						b *= x * this._maxVal;
					}
					if (gridID == 4)
					{
						r = 255 - r;
						g = 255 - g;
						b = 255 - b;
						if (r == 0 && g == 0 && b == 0)
							r = g = b = 1;
						if (y == 0 && x == 0)
						{
							this._minRGB = 0;
							this._minVal = r;
							if (this._minVal < g)
							{
								this._minVal = g;
								this._minRGB = 1;
							}
							if (this._minVal < b)
							{
								this._minVal = b;
								this._minRGB = 2;
							}
							this._minVal = this._minVal;
							this._minVal = 1 / (this._minVal / 255) / 8;
						}
						r = 255 - r * (7 - x) * this._minVal;
						g = 255 - g * (7 - x) * this._minVal;
						b = 255 - b * (7 - x) * this._minVal;
					}
					elem.css('background', _util.toClr(r, g, b));
				}
				if (gridID > 2)
					break;
			}
		}
		this._lbl[0].innerHTML = str ? _util.fixClr(str) : this._clrTxt(rgb[0], 'red') + ',' + this._clrTxt(rgb[1], 'green') + ',' + this._clrTxt(rgb[2], 'blue');
		this._fixThumbs(this._thumbs, rgb);
	},
	_fixThumbs: function(thumbs, rgb)
	{
		thumbs[6][0].style.top = thumbs[0][0].style.top = thumbs[1][0].style.top = this._rgbToPos(1, true);
		thumbs[5][0].style.left = thumbs[0][0].style.left = thumbs[2][0].style.left = this._rgbToPos(0, true);
		thumbs[7][0].style.left = thumbs[8][0].style.top = thumbs[2][0].style.top = thumbs[1][0].style.left = this._rgbToPos(2);
		thumbs[3][0].style.left = this._rgbToPos(this._maxRGB);
		thumbs[4][0].style.left = this._rgbToPos(this._minRGB);
		var clr = _util.toClr(rgb);
		var clr2 = _util.toClr(255 - rgb[0], rgb[1] >> 1, 255 - rgb[2]);
		for (var i = 0; i < 5; i++)
		{
			thumbs[i][0].style.background = clr;
			thumbs[i][0].style.borderColor = clr2;
		}
		if (this._rgbStr)
			clr = _util.fixClr(this._rgbStr);
		this._clr[0][0].style.background = this._clr[1][0].style.borderColor = this._clr[2][0].style.color = clr;
		this._lbl[0].title = this.options.currentColorTitle.replace('{0}', clr);
		if (this._autoUpdate)
			this.update();
	},
	_findTarget: function()
	{
		var me = this;
		var targ = me._targ, o = me.options;
		if (targ)
			return targ;
		if (targ = o.target)
		{
			if (targ.nodeName)
				targ = $(targ);
			else if (targ.substring)
				targ = $('#' + targ);
			if (!targ.offset || !targ[0])
				targ = null;
			else if (o.targetEventToShow && !targ[0]._igClrTrigger)
			{
				targ[0]._igClrTrigger = me;
				targ.bind(o.targetEventToShow, me._targEvt);
			}
		}
		return me._targ = targ;
	},
	_show: function(elem, width, height, fire)
	{
		if (fire) if (!this._trigger('visibilityChange', null, {show: true}))
			return true;
		elem.css({opacity:0, height:'0px', width:'100px', display:'', visibility:'visible'});
		if (width)
			elem.animate({opacity:1, height:height, width:width}, 400, null, function()
			{
				elem.css('filter', '');
			});
	},
	_hide: function(elem, fire)
	{
		if (fire) if (!this._trigger('visibilityChange', null, {show: false}))
			return true;
		if (elem)
			elem.animate({opacity:0.6}, 150).animate({opacity:0, height:0, width:100}, 300, null, function()
			{
				elem.css({display:'none', visibility:'hidden'});
			});
	},
	_targEvt: function(e)
	{
		var obj, src = e.target;
		while (src && src.nodeName)
		{
			if (obj = src._igClrTrigger)
				return obj.visible(!obj.visible());
			src = src.parentNode;
		}
	},
	_doChange: function(e, targObj, prop, dd)
	{
		var targ = targObj[0];
		var val = this.value(), old = targObj.css(prop);
		if (this._trigger('updateTarget', e, {target: targ, value: val, oldValue:old, attribute: prop, dragDrop: dd}))
		{
			this._undo = {targ:targ, prop:prop, val:old};
			targ.style[prop] = val;
		}
	},
	gradientBackColor: function(clr)
	{
		if (!clr)
			return this.options.gradientColor;
		this.options.gradientColor = clr;
		if (this._grad)
			$(this._grad).igBackGradient({rgb:clr});
	},
	setFocus: function()
	{
		if (this._foc && !this._hasFocus) try
		{
			this._foc[0].focus();
		}catch(ex){}
	},
	visible: function(show, init)
	{
//_bug4('vis:'+show+' null:'+(show==null)+' init:'+init);
		var me = this;
		var o = this.options;
		var vis = o.visible;
		if (init)
			show = vis;
		if (show == null)
			return vis;
		if (vis == show && !init)
			return;
		o.visible = show;
		if (show || init)
		{
			this._initOld(init);
			if (!show)
				return;
			this._fillRGB(me._rgbStr);
			this._clrOld.css('background', this._old);
			this._moveLblBack();
		}
		var targ = this._findTarget(), elem = this.element;
		if (show)
		{
			this._moveLblBack();
			if (this._show(elem, this._width, this._height, 1))
				return;
			if (targ)
			{
				var xy = targ.offset();
				xy.top += targ.outerHeight();
				xy.left -= 5;
				elem.offset(xy);
			}
			if (!init)
				this.setFocus();
		}
		else if (!init)
		{
			/* hide list of color names */
			if (this._listOn)
				this._doList();
			if (this._helpOn)
				this._doHelp();
			this._hide(elem, 1);
		}
	},
	target: function(targ)
	{
		var o = this.options;
		if (this._targ)
		{
			this._targ[0]._igClrTrigger = null;
			if (o.targetEventToShow)
				this._targ.unbind(o.targetEventToShow, this._targEvt);
		}
		this._targ = null;
		o.target = targ;
	},
	update: function(e)
	{
		var targ = this._findTarget(), css = this.options.targetProp;
		if (targ && css)
			this._doChange(e, targ, css);
	},
	value: function(val)
	{
		if (!val)
			return (this._rgbStr != null) ? this._rgbStr : _util.toClr(this._rgb);
		if (val.indexOf('(') >= 0 || val.indexOf(',') >= 0)
			val = _util.toClr(_util.toRGB(val));
		this._fillRGB(val);
	},
	destroy: function()
	{
		if (!this._elem2)
			return;
		/* unbind/remove target */
		this.target();
		var i, elem = this.element;
		//elem.removeClass('ui-state-active');
		/* unbind possible document events */
		this._onMouseUp();
		this._onMouseMove();
		/* unbind events */
		elem.unbind(this._evts);
		if (this._foc)
			this._foc.unbind();
		/* remove dynamic elements */
		this._elem2.remove();
		elem.removeClass(this._myCss);
		/* restore old style attributes which were modified */
		_util.css(elem, this._oldCss, 1);
		$.Widget.prototype.destroy.apply(this, arguments);
		this._grad = this._evts = this._grids = this._axis = this._thumbs = this._hovElems = this._drag = null;
		this._targ = this._elem2 = this._foc = this._list = this._listHover = this._clr = this._lbl = null;
		return this;
	}
});
$.extend($.ui.igColorEditor,{version: '1.0.0'});

/* rounded corners with gradient background */
$.fn.extend(
{    
	/* rounded corners with gradient background */
	/* o: options are following */
	/*  rgb: base color, can be string like "Red", "#F0C088", "RGB(200,10,10)", "(200,10,100)", or array of colors [200,10,100] */
	/*  width: number of pixels for width of target (supported only on initialization) */
	/*  height: number of pixels for height of target (supported only on initialization) */
	/*  lightEdges: boolean true means that edges will be lighter than background */
	/*  remove: boolean true means that old/existing gradient will be removed */
	igBackGradient: function(o)
	{
		if (!o)
			o = {};
		if (o.rgb && o.rgb.substring)
			o.rgb = _util.toRGB(o.rgb);
      return this.each(function()
      {
			var me = $(this);
			var div = me[0];
			var grad = div._grad;
			if (!grad)
				_util.css(me, grad = div._grad = {width:null, height:null, backgroundColor:null, borderWidth:null, position:null});
			/* reference to first child created by igBackGradient */
			var div0 = grad._elem;
			var nodes = div.childNodes, index = -1;
			/* find reference to first child created by igBackGradient */
			if (div0)
			{
				while (++index < nodes.length)
					if (nodes[index] == div0)
						break;
				if (index >= nodes.length + grad._count)
					return;
			}
			if (o.remove)
			{
				if (!div0)
					return;
				var i = grad._count;
				while (i-- > 0)
					div.removeChild(nodes[index + i]);
				_util.css(me, grad, true);
				div._grad = null;
				return;
			}
			var rgb = o.rgb, light = o.lightEdges;
			if (!rgb) if (!(rgb = grad._rgb))
				rgb = _util.toRGB(grad.backgroundColor);
			if (light == null)
				if ((light = grad._light) == null)
					light = false;
			grad._rgb = rgb;
			grad._light = light;
			var end = 13, horiz = true;
			/* create elements for igBackGradient */
			if (!div0)
			{
				var width = o.width, height = o.height;
				if (!width)
					if (!(width = me.outerWidth()))
						if (isNaN(width = parseInt(grad.width)))
							width = 0;
				if (!height)
					if (!(height = me.outerHeight()))
						if (isNaN(height = parseInt(grad.height)))
							height = 0;
				if (width < 26)
					div.style.width = (width = 26) + 'px';
				if (height < 26)
					div.style.height = (height = 26) + 'px';
				var pos = grad.position;
				if (pos != 'absolute' && pos != 'relative')
					div.style.position = 'relative';
				div.style.borderWidth = '0px';
				div.style.background = 'transparent';
				grad._count = 0;
				var first = div.firstChild;
				while (true)
				{
					for (var x = 0; x <= end; x++) for (var y = 0; y < 2; y++)
					{
						var elem = $('<div />');
						/* reference to first child created by igBackGradient */
						/* it will be used by change of color and clean */
						if (!div0)
							div0 = grad._elem = elem[0];
						if (first)
							div.insertBefore(elem[0], first);
						else
							div.appendChild(elem[0]);
						grad._count++;
						var style = elem[0].style;
						var val, gap = 3 - x;
						if (x == 0) gap = 4;
						if (x > 2) gap = 1;
						if (x > 3) gap = 0;
						if (horiz)
							style.left = gap + 'px';
						else
						{
							gap = end + 2 - gap;
							style.top = gap + 'px';
						}
						style.position = 'absolute';
						if (y > 0)
						{
							if (horiz)
								style.top = '100%';
							else
								style.left = '100%';
						}
						val = (x * (1 - y * 2) - y * (horiz ? 3 : 3)) + 'px';
						if (horiz)
						{
							style.marginTop = val;
							style.width = (width - gap * 2) + 'px';
						}
						else
						{
							style.marginLeft = val;
							style.height = (height - gap * 2) + 'px';
						}
						val = (end - x) * (end - x) >> 1;
						if (light)
							val = -val;
						style.background = _util.toClr(rgb[0] - val, rgb[1] - val, rgb[2] - val);
						style.fontSize = style.lineHeight = '1px';
						if (x == end)
						{
							if (horiz)
								style.height = (height - x * 2) + 'px';
							break;
						}
						if (horiz)
							style.height = '3px';
						else
							style.width = '3px';
					}
					horiz = !horiz;
					end = 8;
					if (horiz)
						break;
				}
				return;
			}
			/* change color of all child nodes created by igBackGradient */
			while (true)
			{
				for (var x = 0; x <= end; x++) for (var y = 0; y < 2; y++)
				{
					var elem = nodes[index++];
					if (!elem)
						return;
					var val = ((end - x) * (end - x) >> 1);
					if (light)
						val = -val;
					elem.style.background = _util.toClr(rgb[0] - val, rgb[1] - val, rgb[2] - val);
					if (x == end)
						break;
				}
				horiz = !horiz;
				end = 8;
				if (horiz)
					break;
			}
		});
	}
});
/* utility help functions */
var _util =
{
	cancelEvt: function(e)
	{
		if (e)
		{
			e.preventDefault();
			e.stopPropagation();
		}
	},
	css: function(elem, o, undo)
	{
		for (var i in o) if (i.indexOf('_') != 0) try
		{
			if (!undo)
				o[i] = elem.css(i);
			else if (o[i] != null)
				elem.css(i, o[i]);
		}
		catch(i){}
	},
	fixClr: function(clr)
	{
		var i = clr.indexOf('(');
		if (i >= 0)
		{
			clr = clr.substring(i + 1);
			return ((i = clr.indexOf(')')) >= 0) ? clr.substring(0, i) : clr;
		}
		if (clr.indexOf('#') == 0)
			return clr.toUpperCase();
		if ((i = clr.charCodeAt(0)) > 47) if (i < 58)
			return clr;
		return clr.substring(0, 1).toUpperCase() + clr.substring(1).toLowerCase();
	},
	toRGB: function(clr)
	{
		if (!clr || clr.length < 2)
			return [200, 200, 200];
		clr = clr.toUpperCase();
		var i = $.ui.igColorEditor.namedColors[clr];
		if (i)
			clr = i;
		if (clr.charAt(0) == '#')
		{
			if (clr.length == 4)
				return [this.toInt(clr, 1) * 17, this.toInt(clr, 1) * 17, this.toInt(clr, 1) * 17];
			return [this.toInt(clr, 1) * 16 + this.toInt(clr, 2), this.toInt(clr, 3) * 16 + this.toInt(clr, 4), this.toInt(clr, 5) * 16 + this.toInt(clr, 6)];
		}
		clr = this.fixClr(clr);
		if (clr.indexOf(',') > 0)
		{
			clr = clr.split(',');
			if (clr.length == 3)
				return [parseInt(clr[0]), parseInt(clr[1]), parseInt(clr[2])];
		}
		return [200, 200, 200];
	},
	toInt: function(str, i)
	{
		var val = str.charCodeAt(i) - 48;
		return (val < 10) ? val : (val - 7);
	},
	toClr: function(r, g, b)
	{
		if (g == null)
		{
			g = r[1];
			b = r[2];
			r = r[0];
		}
		return '#' + this.toHex(r) + this.toHex(g) + this.toHex(b);
	},
	toHex: function(x)
	{
		if (x < 0) x = 0;
		if (x > 255) x = 255;
		x = Math.floor(x);
		var i = Math.floor(x / 16);
		x -= i * 16;
		return '' + ((i > 9) ? String.fromCharCode(55 + i) : i) + ((x > 9) ? String.fromCharCode(55 + x) : x);
	}
};
$.ui.igColorEditor.namedColors = 
{
	TRANSPARENT:'',
	BLACK:'#000000',
	DIMGRAY:'#696969',
	GRAY:'#808080',
	DARKGRAY:'#A9A9A9',
	SILVER:'#C0C0C0',
	LIGHTGREY:'#D3D3D3',
	WHITE:'#FFFFFF',
	POWDERBLUE:'#B0E0E6',
	LIGHTBLUE:'#ADD8E6',
	SKYBLUE:'#87CEEB',
	AQUAMARINE:'#7FFFD4',
	CYAN:'#00FFFF',
	DODGERBLUE:'#1E90FF',
	BLUE:'#0000FF',
	NAVY:'#000080',
	TEAL:'#008080',
	STEELBLUE:'#4682B4',
	CADETBLUE:'#5F9EA0',
	LIGHTGREEN:'#90EE90',
	LIME:'#00FF00',
	YELLOWGREEN:'#9ACD32',
	GREEN:'#008000',
	DARKGREEN:'#006400',
	OLIVE:'#808000',
	DARKKHAKI:'#BDB76B',
	PINK:'#FFC0CB',
	THISTLE:'#D8BFD8',
	PLUM:'#DDA0DD',
	VIOLET:'#EE82EE',
	MAGENTA:'#FF00FF',
	CRIMSON:'#DC143C',
	RED:'#FF0000',
	PURPLE:'#800080',
	MAROON:'#800000',
	BROWN:'#A52A2A',
	CHOCOLATE:'#D2691E',
	TOMATO:'#FF6347',
	CORAL:'#FF7F50',
	SALMON:'#FA8072',
	ORANGE:'#FFA500',
	TAN:'#D2B48C',
	YELLOW:'#FFFF00',
	KHAKI:'#F0E68C',
	WHEAT:'#F5DEB3',
	IVORY:'#FFFFF0'
};
}(jQuery));
