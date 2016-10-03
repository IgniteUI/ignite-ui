/*
 * Infragistics.Web.ClientUI jQuery Shared <build_number>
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
 *  ig.util.js
 */

/*global window */
/*global jQuery */
/*global Class */
(function ($) {
	// Loading indicator widget 
    $.widget("ui.igLoading", {
		options: {
			cssClass: null,
			// K.D. December 19th, 2011 Bug #98217 Adding an option to calculate additional vertical offset
			includeVerticalOffset: true
		},
		_indicator: null,
		_create: function () {
			// M.H. 13 May 2011 fix bug 75501
			var offset, css;

			css = this.options.cssClass === null ? "ui-igloadingmsg" : this.options.cssClass;
			this._hgrid = this.element.closest('.ui-iggrid-root').closest('.ui-iggrid');
			if (this.element.children('.' + css).length === 0) {
				this._indicator = $('<span></span>').appendTo("body").attr('id', this.element[0].id + '_loading').addClass(css);
				// calculate position
				//op = this.element.offsetParent();
				//if (op.is('body')) {
				offset = this.element.offset();
				//} else {
				//	offset = op.position();
				//}
				//this._indicator.css('left', offset.left + this.element.innerWidth() / 2).css('top', offset.top + this.element.innerHeight() / 2);
				this.refreshPos();
			}
		},
		indicatorElement: function () {
			return this._indicator;
		},
		indicator: function () {
			return this;
		},
		show: function (refresh) {
			if (refresh !== false) {
				this.refreshPos();
			}
			this._resId = setInterval($.proxy(this._resizeContainer, this), 300);
			this._indicator.css("display", "").css("visibility", "visible");
		},
		hide: function () {
			this._indicator.css("display", "none").css("visibility", "hidden");
			clearInterval(this._resId);
		},
		_resizeContainer: function () {
			var offset = this.element.offset();
			if (offset.top + this.element.innerHeight() / 2 !== this._indicator.css('top')) {
				this.refreshPos();
			}
		},
		refreshPos: function () {
			var offset = this.element.offset(), top = offset.top + this.element.innerHeight() / 2,
				left = offset.left + this.element.innerWidth() / 2, verticalOffset; // special offset in case the grid is taller than the browser window
			if (this._hgrid.length > 0 && top > this._hgrid.offset().top + this._hgrid.height()) {
				// we don't want to show the loading indicator of child grids out of the area of their parent grids
				return;
			}
			if (this._hgrid.length > 0 && left > this._hgrid.offset().left + this._hgrid.width()) {
				return;
			}
			// account for top going out of the visible browser window
			// A.T. 22 Nov 2011 - fix for #76784
			// K.D. December 19th, 2011 Bug #98217 No additional offset is required if the indicator is in a tree
			if (this.options.includeVerticalOffset && top > $(window).height()) {
				verticalOffset = ($(window).height() - offset.top - $(window).scrollTop()) / 2;
				// position the loading indicator above the end of the browser window
				top = $(window).height() - verticalOffset < offset.top ? offset.top + verticalOffset : $(window).height() - verticalOffset;
			}
			this._indicator.css('left', left).css('top', top);
		},
		destroy: function () {
			clearInterval(this._resId);
			this._indicator.remove();
		}
    });
    $.extend($.ui.igLoading, {version: '<build_number>'});

	$.widget("ui.igSlider", $.ui.mouse, {
		options: {
			/* type="bool" Get or set whether the slide handle will animate when it is moved. */
			animate: false,
			/* type="number" Get or set the slider range maximum value. */
			max: 100,
			/* type="number" Get or set the slider range minimum value. */
			min: 0,
			/* type="horizontal|vertical" Get or set the slider orientation. */
			orientation: 'horizontal',
			/* type="number" Get or set the step with which the value is increased. */
			step: 1,
			/* type="number" Get or set the slider value. */
			value: 0,
			/* Get or set the bookmarks array. */
			bookmarks: [{
				/* type="number" Get or set the bookmark value. Should be between slider min and max values. */
				value: 0,
				/* type="string" Get or set the bookmark title. Show in tooltip on hover. */
				title: '',
				/* type="bool" Get or set whether the bookmark is disabled or not. */
				disabled: false,
				/* type="string" Get or set a custom css class to be applied to the bookmark anchor element. */
				css: ''
		    }],
			/* type="bool" Get or set the whether to show bookmarks title on bookmark hover or not. */
			showBookmarkTitle: true,
			/* type="bool" Get or set whether the handle will be moved to the bookmark position when a bookmark is clicked. */
			syncHandleWithBookmark: true
		},

		css: {
			/* Get or set the widget base CSS classes. */
			"baseClasses" : "ui-igslider ui-widget ui-widget-content ui-corner-all",
			/* Get or set the CSS class applied to the widget when orientation is horizontal. */
			"horizontalOrientationClass" : "ui-igslider-horizontal",
			/* Get or set the CSS class applied to the widget when orientation is vertical. */
			"verticalOrientationClass" : "ui-igslider-vertical",
			/* Get or set the CSS class applied when the widget is disabled. */
			"sliderDisabledClass" : "ui-igslider-disabled ui-disabled",
			/* Get or set the CSS class applied on the slider handle. */
			"handleClass" : "ui-igslider-handle",
			/* Get or set the CSS class applied on the bookmark anchors. */
			"bookmarkClass" : "ui-igslider-bookmark",
			/* Get or set the CSS class applied on the bookmarks when they are disabled. */
			"bookmarkDisabledClass" : "ui-igslider-bookmark-disabled",
			/* Get or set the CSS class applied on the bookmark tooltips. */
			"bookmarkTooltipClass" : "ui-igslider-bookmark-tooltip"
		},

		events: {
			/* cancel="true" Defines the slide start event. */
			start: "start",
			/* cancel="true" Defines the slide event. Fired when the user is sliding with mouse. */
			slide: "slide",
			/* Defines the slide stop event. Fired to mark the end of a sliding action. */
			stop: "stop",
			/* Defines the slider value change event. Fired when the value of the slider changes. It fires after the slide event. */
			change: "change",
			/* Defines the slider bookmark hit event. Fired when the slider handle passes after the bookmark value. */
			bookmarkHit: "bookmarkhit",
			/* cancel="true" Defines the slider bookmark click event. Fired when a bookmark is clicked. */
			bookmarkClick: "bookmarkclick"
		},

		_numpages : 5,

		widget: function () {
		    return this.element;
	    },

		_createWidget: function (options, element) {
			/* !Strip dummy objects from options, because they are defined for documentation purposes only! */
			this.options.bookmarks = [];
			$.Widget.prototype._createWidget.apply(this, arguments);
		},

		_create: function () {
			var o = this.options,
				self = this,
				css = this.css;
			this._keySliding = false;
			this._mouseSliding = false;
			this._animateOff = true;
			this._handleIndex = null;
			this._detectOrientation();
			this._mouseInit();

			this.element.addClass(css.baseClasses);

			if (o.disabled) {
				this.element.addClass(css.sliderDisabledClass);
			}

			if ($(".ui-igslider-handle", this.element).length === 0) {
				$("<a href='#'></a>").appendTo(this.element).addClass(css.handleClass);
			}

			// TODO we should think of a different way to find the handle as the class can be changed by the user
			// and it may not be just one class
			this.handles = $(".ui-igslider-handle", this.element).addClass("ui-state-default" + " ui-corner-all").bind({
				click: function (event) {
					event.preventDefault();
				},
				mouseover: function () {
					if (!o.disabled) {
						$(this).addClass("ui-state-hover");
					}
				},
				mouseout: function () {
					$(this).removeClass("ui-state-hover");
				},
				focus: function () {
					if (!o.disabled) {
						$(".ui-igslider .ui-state-focus").removeClass("ui-state-focus");
						$(this).addClass("ui-state-focus");
					} else {
						$(this).blur();
					}
				},
				blur: function () {
					$(this).removeClass("ui-state-focus");
				},
				keydown: function (event) {
					var ret = true,
						index = $(this).data("index.ui-igslider-handle"),
						allowed,
						curVal,
						newVal,
						step;

					if (self.options.disabled) {
						return;
					}

					switch (event.keyCode) {
					case $.ui.keyCode.HOME:
					case $.ui.keyCode.END:
					case $.ui.keyCode.PAGE_UP:
					case $.ui.keyCode.PAGE_DOWN:
					case $.ui.keyCode.UP:
					case $.ui.keyCode.RIGHT:
					case $.ui.keyCode.DOWN:
					case $.ui.keyCode.LEFT:
						ret = false;
						if (!self._keySliding) {
							self._keySliding = true;
							$(this).addClass("ui-state-active");
							allowed = self._start(event, index);
							if (allowed === false) {
								return;
							}
						}
						break;
					}

					step = self.options.step;
					curVal = newVal = self.value();

					switch (event.keyCode) {
					case $.ui.keyCode.HOME:
						newVal = self.options.min;
						break;
					case $.ui.keyCode.END:
						newVal = self.options.max;
						break;
					case $.ui.keyCode.PAGE_UP:
						newVal = self._trimValue(curVal + ((self.options.max - self.options.min) / this._numpages));
						break;
					case $.ui.keyCode.PAGE_DOWN:
						newVal = self._trimValue(curVal - ((self.options.max - self.options.min) / this._numpages));
						break;
					case $.ui.keyCode.UP:
					case $.ui.keyCode.RIGHT:
						if (curVal === self.options.max) {
							return;
						}
						newVal = self._trimValue(curVal + step);
						break;
					case $.ui.keyCode.DOWN:
					case $.ui.keyCode.LEFT:
						if (curVal === self.options.min) {
							return;
						}
						newVal = self._trimValue(curVal - step);
						break;
					}

					self._slide(event, index, newVal);

					return ret;
				},
				keyup: function (event) {
					var index = $(this).data("index.ui-igslider-handle");

					if (self._keySliding) {
						self._keySliding = false;
						self._stop(event, index);
						self._change(event, index);
						$(this).removeClass("ui-state-active");
					}
				}
			}).each(function (i) {
				$(this).data("index.ui-igslider-handle", i);
			});

			this.handle = this.handles.eq(0);

			this._renderBookmarks();

			this._refreshValue();

			this._animateOff = false;
		},

		_renderBookmarks: function () {
			if (this.options.bookmarks && this.options.bookmarks.length > 0) {
				var len = this.options.bookmarks.length,
					i = 0,
					o = this.options,
					css = this.css,
					mark,
					self = this;

				for (i; i < len; i++) {
					mark = o.bookmarks[i];
					$("<a href='#'></a>").appendTo(this.element).data("index.ui-igslider-bookmark", i).addClass(mark.disabled ? css.bookmarkDisabledClass : css.bookmarkClass).addClass(mark.css && mark.css.length > 0 ? mark.css : '').css('left', (o.min !== o.max) ? ((mark.value - o.min) / (o.max - o.min) * 100) + '%' : '0%');
				}

				this.bookmarks = $(".ui-igslider-bookmark", this.element).addClass("ui-state-default").bind({
					mousedown: function (event) {
						var noCancel = true,
							bookmarkIndex = $(this).data("index.ui-igslider-bookmark");
						event.preventDefault();
						event.stopPropagation();
						noCancel = self._bookmarkClicked(event, bookmarkIndex);
						if (self.options.syncHandleWithBookmark && noCancel) {
							self._slide(event, 0, self.options.bookmarks[bookmarkIndex].value);
						}
					},
					// K.D. May 28, 2011 Bug #68785 we need the browser event to position the tooltip
					mouseover: function (event) {
						if (!o.disabled) {
							$(this).addClass("ui-state-hover");
							if (self.options.showBookmarkTitle) {
								self._showBookmarkTitle($(this), event);
							}
						}
					},
					mouseout: function () {
						if (!o.disabled) {
							$(this).removeClass("ui-state-hover");
							if (self.options.showBookmarkTitle) {
								self._hideBookmarkTitle($(this));
							}
						}
					},
					// K.D. May 27, 2011 Bug #73417 The browser window jumps if we don't prevent the default action of the
					// bookmark click
					click: function (event) {
						event.preventDefault();
					}
				});
				this._createBookmarkTooltip();
				this._buildBookmarkHit();
			}
		},

		destroy: function () {
			this.handles.remove();
			this.clearBookmarks();

			this.element
				.removeClass(this.css.baseClasses +
					" ui-igslider-horizontal" +
					" ui-igslider-vertical" +
					" ui-igslider-disabled")
				.removeData("slider")
				.unbind(".slider");

			this._mouseDestroy();

			return this;
		},

		_id: function (suffix) {
			return this.element[0].id + suffix;
		},

		_showBookmarkTitle: function (bookmark, browserEvent) {
			var tooltip = $('#' + this._id('_tooltip')),
				title = this.options.bookmarks[bookmark.data("index.ui-igslider-bookmark")].title;
			if (title && title.length > 0) {
				tooltip.igTooltip('option', 'text', title);
				// K.D. May 28, 2011 Bug #68785 we need the browser event to position the tooltip
				tooltip.css('top', browserEvent.pageY - tooltip.outerHeight() - 5)
					.css('left', browserEvent.pageX - (tooltip.width() / 2) + (bookmark.width() / 2)).show();
			}
		},

		_hideBookmarkTitle: function (bookmark) {
			$('#' + this._id('_tooltip')).hide();
		},

		_createBookmarkTooltip: function () {
			var html = '<div id="' + this._id("_tooltip") + '" class="' + this.css.bookmarkTooltipClass + '"></div>';
			// K.D. May 28, 2011 Bug #68785 we beed the tooltip attached to the body to position it correctly when needed
			$(html).appendTo($(document.body)).igTooltip({
				arrowLocation: 'bottom'
			}).hide();
		},

		clearBookmarks: function () {
			if (this.bookmarks) {
				this.bookmarks.remove();
			}
		},

		_mouseCapture: function (event) {
			var o = this.options,
				position,
				normValue,
				index = 0,
				handle = this.handles.eq(index),
				self = this,
				offset,
				mouseOverHandle;

			if (o.disabled) {
				return false;
			}

			this.elementSize = {
				width: this.element.outerWidth(),
				height: this.element.outerHeight()
			};
			this.elementOffset = this.element.offset();

			position = { x: event.pageX, y: event.pageY };
			normValue = this._normValueFromMouse(position);

			this._mouseSliding = true;

			self._handleIndex = index;

			handle.addClass("ui-state-active");
			if (!$.browser.opera) {
				handle.focus();
			}

			offset = handle.offset();
			mouseOverHandle = !$(event.target).parents().andSelf().is(".ui-igslider-handle");
			this._clickOffset = mouseOverHandle ? { left: 0, top: 0 } : {
				left: event.pageX - offset.left - (handle.width() / 2),
				top: event.pageY - offset.top -
					(handle.height() / 2) -
					(parseInt(handle.css("borderTopWidth"), 10) || 0) -
					(parseInt(handle.css("borderBottomWidth"), 10) || 0) +
					(parseInt(handle.css("marginTop"), 10) || 0)
			};

			this._slide(event, index, normValue);
			this._animateOff = true;

			this._mouseUpHandler = function (event) {
				return self._mouseStop(event);
			};

			// A.Y. June 6, 2011 Bug# 73864 - the ui.mouse plugin that we extend is not firing _mouseStop unless there is a slide
			// in which case it fires _mouseStart and then _mouseStop, so we should handle the mouseUp event 
			// unless _mouseStart is fired before that
			$(document).bind('mouseup.' + this.widgetName, this._mouseUpHandler);

			return true;
		},

		_mouseStart: function (event) {
			// A.Y. June 6, 2011 Bug# 73864 - _mouseStart is fired so we can unbind our mauseUp handler 
			// as we know now that _mouseStop will be fired
			$(document).unbind('mouseup.' + this.widgetName, this._mouseUpHandler);

			return this._start(event, this._handleIndex);
		},

		_mouseDrag: function (event) {
			var position = { x: event.pageX, y: event.pageY },
				normValue = this._normValueFromMouse(position);

			this._slide(event, this._handleIndex, normValue);

			return false;
		},

		_mouseStop: function (event) {
			var self = this;
			this.handles.removeClass("ui-state-active");
			// S.S. November 22, 2011, Bug #76208 If mouseSliding is set to false right away a sync issue appears because the 
			// VideoPlayer is not forbidden from progressing through the video and updates the position before the new sliding 
			// one is applied making the slider jump between the old and the new position.
			setTimeout(function () { self._mouseSliding = false; }, 1000);

			this._stop(event, this._handleIndex);
			this._change(event, this._handleIndex);

			this._handleIndex = null;
			this._clickOffset = null;
			this._animateOff = false;
			return false;
		},

		_detectOrientation: function () {
			var o = this.options,
				css = this.css;
			if (o.orientation === "vertical") {
				this.orientation = "vertical";
				this.element.removeClass(css.horizontalOrientationClass).addClass(css.verticalOrientationClass);
			} else {
				this.orientation = "horizontal";
				this.element.removeClass(css.verticalOrientationClass).addClass(css.horizontalOrientationClass);
			}
		},

		_normValueFromMouse: function (position) {
			var pixelTotal,
				pixelMouse,
				percentMouse,
				valueTotal,
				valueMouse;

			if (this.orientation === "horizontal") {
				pixelTotal = this.elementSize.width;
				pixelMouse = position.x - this.elementOffset.left - (this._clickOffset ? this._clickOffset.left : 0);
			} else {
				pixelTotal = this.elementSize.height;
				pixelMouse = position.y - this.elementOffset.top - (this._clickOffset ? this._clickOffset.top : 0);
			}

			percentMouse = (pixelMouse / pixelTotal);
			if (percentMouse > 1) {
				percentMouse = 1;
			}
			if (percentMouse < 0) {
				percentMouse = 0;
			}
			if (this.orientation === "vertical") {
				percentMouse = 1 - percentMouse;
			}

			valueTotal = this.options.max - this.options.min;
			valueMouse = this.options.min + percentMouse * valueTotal;

			return this._trimValue(valueMouse);
		},

		_start: function (event, index) {
			var uiHash = {
				handle: this.handles[index],
				value: this.value()
			};
			return this._trigger(this.events.start, event, uiHash);
		},

		_slide: function (event, index, newVal) {
			var allowed;
			if (newVal !== this.value()) {
				// A slide can be canceled by returning false from the slide callback
				allowed = this._trigger(this.events.slide, event, {
					handle: this.handles[index],
					value: newVal
				});
				if (allowed !== false) {
					this.value(newVal);
				}
			}
		},

		_stop: function (event, index) {
			var uiHash = {
				handle: this.handles[index],
				value: this.value()
			};
			this._trigger(this.events.stop, event, uiHash);
		},

		_change: function (event, index) {
			if (!this._keySliding && !this._mouseSliding) {
				var uiHash = {
						handle: this.handles[index],
						value: this.value()
					};
				this._trigger(this.events.change, event, uiHash);
				this._checkBookmarkHit(uiHash.value, event);
				if (uiHash.value === this.options.max && this._marksHit && this._marksHit.length === 0) {
					this._buildBookmarkHit();
				}
			}
		},

		_checkBookmarkHit: function (currentValue, event) {
			if (this._marksHit && this._marksHit.length > 0 && currentValue >= this._marksHit[0].value) {
				var index = this._marksHit[0].index;
				this._marksHit.shift();
				this._bookmarkHit(event, index);
			}
		},

		_buildBookmarkHit: function () {
			var b = this.options.bookmarks || [],
				i = b.length - 1;
			this._marksHit = [];
			for (i; i >= 0; i--) {
				if (!b[i].disabled) {
					this._marksHit.push({value: b[i].value, index: i });
				}
			}
			this._marksHit.sort(this._sortBookmarksJSON);
			this._marksHit = $.extend(true, [], this._marksHit);
		},

		_sortBookmarksJSON: function (a, b) {
			return (a.value - b.value);
		},

		_bookmarkClicked: function (event, index) {
			var uiHash = {
				bookmarkElement: this.bookmarks[index],
				bookmark: this.options.bookmarks[index]
			};
			return this._trigger(this.events.bookmarkClick, event, uiHash);
		},

		_bookmarkHit: function (event, index) {
			var uiHash = {
				bookmarkElement: this.bookmarks[index],
				bookmark: this.options.bookmarks[index]
			};

			// K.D. June 24th, 2011 Bug #77536 If we have autohide=true and we check for bookmark pins to be visible
			// then the bookmark hit event would never be fired /*if (uiHash.bookmarkElement && $(uiHash.bookmarkElement).is(':visible'))*/
			if (uiHash.bookmarkElement) {
				this._trigger(this.events.bookmarkHit, event, uiHash);
			}
		},

		value: function (newValue) {
			if (arguments.length) {
				this.options.value = this._trimValue(newValue);
				this._refreshValue();
				this._change(null, 0);
			}
			return this._value();
		},

		_setOption: function (key, value) {
			$.Widget.prototype._setOption.apply(this, arguments);

			switch (key) {
			case "disabled":
				if (value) {
					this.handles.filter(".ui-state-focus").blur();
					this.handles.removeClass("ui-state-hover");
					this.handles.attr("disabled", "disabled");
					this.element.addClass("ui-disabled");
				} else {
					this.handles.removeAttr("disabled");
					this.element.removeClass("ui-disabled");
				}
				break;
			case "orientation":
				this._detectOrientation();
				this._refreshValue();
				break;
			case "value":
				if (this._mouseSliding === true) {
					return;
				}
				this._animateOff = true;
				this._refreshValue();
				this._change(null, 0);
				this._animateOff = false;
				break;
			case "bookmarks":
				this.clearBookmarks();
				this._renderBookmarks();
				break;
			}
		},

		_value: function () {
			return this._trimValue(this.options.value);
		},

		_trimValue: function (val) {
			if (val < this.options.min) {
				return this.options.min;
			}
			if (val > this.options.max) {
				return this.options.max;
			}
			var step = (this.options.step > 0) ? this.options.step : 1,
				valModStep = val % step,
				alignValue = val - valModStep;

			if (Math.abs(valModStep) * 2 >= step) {
				alignValue += (valModStep > 0) ? step : (-step);
			}
			return parseFloat(alignValue.toFixed(5));
		},

		_normPercentValue: function (val) {
			var decrease = 0, retVal = val;
			if (this.orientation === 'vertical') {
				decrease = (this.handle.outerHeight() / this.element.outerHeight()).toFixed(2) * 100;
			}
			if (val - decrease > 0) {
				retVal = val - decrease;
			}
			return retVal;
		},

		_refreshValue: function () {
			var o = this.options,
				control = this,
				animate = (!this._animateOff ? o.animate : false),
				_set = {},
				value = this.value(),
				valueMin = this.options.min,
				valueMax = this.options.max,
				valPercent = (valueMax !== valueMin) ? (value - valueMin) / (valueMax - valueMin) * 100 : 0;
			_set[control.orientation === "horizontal" ? "left" : "bottom"] = this._normPercentValue(valPercent) + "%";
			this.handle.stop(1, 1)[animate ? "animate" : "css"](_set, o.animate);
		}
	});
	$.extend($.ui.igSlider, {version: '<build_number>'});

	$.widget("ui.igProgressBar", {
		options: {
			animate: false,
            animateTimeout: 100,
			max: 100,
			min: 0,
			orientation: 'horizontal',
			value: 0,
			width: '0px',
			height: '0px',
			range: false,
			endValue: 100 // show discontinous progress. I.e. we have data between value and endValue.
		},

		css: {
			"baseClasses" : "ui-igprogressbar ui-widget ui-widget-content ui-corner-all",
			"horizontalOrientationClass" : "ui-igprogressbar-horizontal",
			"verticalOrientationClass" : "ui-igprogressbar-vertical",
			"disabledClass" : "ui-igprogressbar-disabled ui-disabled",
			"progressRangeClass" : "ui-igprogressbar-range ui-widget-header ui-corner-all"
		},

		events: {
			change: "change"
		},

		_animationOff : true,

		widget: function () {
		    return this.element;
	    },

		_detectOrientation: function () {
			var css = this.css;
			if (this.options.orientation === "vertical") {
				this.orientation = "vertical";
				this.element.removeClass(css.horizontalOrientationClass).addClass(css.verticalOrientationClass);
			} else {
				this.orientation = "horizontal";
				this.element.removeClass(css.verticalOrientationClass).addClass(css.horizontalOrientationClass);
			}
		},

		_id: function (suffix) {
			return this.element[0].id + suffix;
		},

		_create: function () {
			var o = this.options,
				css = this.css;

			this._detectOrientation();

			this.element.addClass(css.baseClasses);

			if (o.disabled) {
				this.element.addClass(css.disabledClass);
			}

			if (o.width !== '0px') {
				this.element.css('width', o.width);
			}

			if (o.height !== '0px') {
				this.element.css('height', o.height);
			}

			if (o.orientation === 'horizontal') {
				$('<div id="' + this._id('_progress') + '" class="' + css.progressRangeClass + '" style="height:100%; top:0px; left:0%; width:0%;"></div>').appendTo(this.element);
			} else {
				$('<div id="' + this._id('_progress') + '" class="' + css.progressRangeClass + '" style="height:0%; bottom:0%; left:0px; width:100%;"></div>').appendTo(this.element);
			}

			this._refreshValue();
		},

		destroy: function () {
			this.element
				.removeClass("ui-igprogressbar" +
					" ui-igprogressbar-horizontal" +
					" ui-igprogressbar-vertical" +
					" ui-igprogressbar-disabled" +
					" ui-widget" +
					" ui-widget-content" +
					" ui-corner-all")
				.removeData("igProgressBar")
				.unbind(".igProgressBar");
			$('#' + this._id('_progress')).remove();
			return this;
		},

		_change: function (event) {
			var uiHash = {
				value: this.value()
			};
			this._trigger(this.events.change, event, uiHash);
		},

		value: function (newValue) {
			if (arguments.length) {
				this.options.value = this._trimValue(newValue);
				this._refreshValue();
				this._change(null);
			}
			return this.options.value;
		},

		_setOption: function (key, value) {
			$.Widget.prototype._setOption.apply(this, arguments);
			var o = this.options;
			switch (key) {
			case "disabled":
				if (value) {
					this.element.addClass(this.css.disabledClass);
				} else {
					this.element.removeClass(this.css.disabledClass);
				}
				break;
			case "orientation":
				this._detectOrientation();
				this._refreshValue();
				break;
			case "value":
				this._animationOff = true;
				o.value = this._trimValue(value);
				this._refreshValue();
				this._change(null);
				this._animationOff = false;
				break;
			case "endValue":
				o.endValue = this._trimValue(value);
				this._refreshValue();
				break;
			case "max":
				if (o.endValue > o.max) {
					o.endValue = o.max;
					this._refreshValue();
				}
				break;
			case "width":
				this.element.css('width', value);
				break;
			case "height":
				this.element.css('height', value);
				break;
            case "animate":
                o.animate = value;
                break;
            case "animateTimeout":
                o.animateTimeout = value;
                break;
			default:
				break;
			}
		},

		_trimValue: function (val) {
			if (val < this.options.min) {
				return this.options.min;
			}
			if (val > this.options.max) {
				return this.options.max;
			}
			return parseInt(val, 10);
		},

		_refreshValue: function () {
			var o = this.options,
				value = o.value,
				valueMin = o.min,
				valueMax = o.max,
				valueEnd = o.endValue,
				valPercent = (valueMax !== valueMin) ? (value - valueMin) / (valueMax - valueMin) * 100 : 0,
				valueEndPercent = (value !== valueEnd) ? (valueEnd - value) / (valueMax - valueMin) * 100 : 0,
                progressBar = $('#' + this._id('_progress'));
			if (o.range) {
				if (o.orientation === 'horizontal') {
					progressBar.css('left', valPercent + '%').css('width', valueEndPercent + '%');
				} else {
					progressBar.css('bottom', valPercent + '%').css('height', valueEndPercent + '%');
				}
			} else {
                if (o.animate === true) {
                    if (o.orientation === 'horizontal') {
                        // in Opera animate width property throws error when width/height is firstly set as 0%
                        if (progressBar[0].style.width === '0%') {
                            progressBar.css({width: '0px'});
                        }
                        //fix for IE, when progress bar is hidden and try to animate throws error
                        if (progressBar.is(':hidden') === false) {
                            progressBar.animate({width: valPercent + '%'}, o.animateTimeout);
                        } else {
                            progressBar.css('width', valPercent + '%');
                        }
				    } else {
                        // in Opera animate width property throws error when width/height is firstly set as 0%
                        if (progressBar[0].style.height === '0%') {
                            progressBar.css({height: '0px'});
                        }
                        //fix for IE, when progress bar is hidden and try to animate throws error
                        if (progressBar.is(':hidden') === false) {
                            progressBar.animate({height: valPercent + '%'}, o.animateTimeout);
                        } else {
                            progressBar.animate({'height': valPercent + '%'}, o.animateTimeout);
                        }
				    }
                } else {
				    if (o.orientation === 'horizontal') {
					    progressBar.css('width', valPercent + '%');
				    } else {
					    progressBar.css('height', valPercent + '%');
				    }
                }
			}
		}
	});
	$.extend($.ui.igProgressBar, {version: '<build_number>'});

    //////////////////////////////////////////////////////////
    //For now igButton could be applied to these elements:
    //  1. input type="button" 
    //  2. input type="submit"
    //  3. a
    //  4. div
    //////////////////////////////////////////////////////////

    $.widget("ui.igButton", {
        options: {
	        width: null,
	        height: null,
	        link: { href: null, target: null, title: null },
	        labelText: "",
	        centerLabel: false,
	        css: null,
            onlyIcons: false,
            icons: {primary: null, secondary: null},
			// M.H. 12 May 2011 - fix bug 74763: add new option for title
            title: false
	    },

        _id: function (suffix) {
			return this.element[0].id + suffix;
        },

        _create: function () {
            var self = this, o = self.options,
                e = this.element,
                inputType,
                css = {
                    //            "baseClasses": "ui-widget ui-igbutton ui-button ui-state-default",
                    //            "baseDisabledClass": "ui-igbutton-disabled ui-state-disabled",
                    /* class for IE6 */
                    "buttonClassIE6": "ui-ie6",
                    "buttonClasses": "ui-button ui-igbutton ui-widget ui-widget-content ui-corner-all ui-state-default",
                    "buttonHoverClasses": "ui-state-hover",
                    "buttonActiveClasses": "ui-state-active", //when button is clicked 
                    "buttonFocusClasses": "ui-state-focus", //when button get focus
                    "buttonLabelClass": "ui-button-text",
                    "buttonDisabledClass": "ui-state-disabled",
                    "buttonPrimaryIconClass": "ui-button-icon-primary ui-icon",
                    "buttonMainElementPrimaryIconClass": " ui-button-text-icon-primary",
                    "buttonMainElementSecondaryIconClass": " ui-button-text-icon-secondary",
                    "buttonSecondaryIconClass": "ui-button-icon-secondary ui-icon",
                    "buttonIconsOnly": "ui-button-icons-only",
                    "buttonIconOnly": "ui-button-icon-only",
                    "buttonIcons": "ui-button-text-icons",
                    "buttonTextOnlyClass" : "ui-button-text-only"
                };

            this._attached = false;

            o.css = $.extend(css, o.css);
            self._getInitValues();

            if (e.is('div')) {
                self._renderDivButton();
            } else if (e.is('a')) {
                self._renderAHref();
            } else if (e.is('input')) {
                inputType = e.attr('type').toUpperCase();
                if (inputType === 'BUTTON' || inputType === 'SUBMIT' || inputType === 'RESET') {
                    self._renderInput();
                } else {
                    // we could not render button for other types
                    return;
                }
            } else if (e.is('button')) {
                self._renderButton();
            } else {
                // we could not render button for other DOM types
                return;
            }

            if (o.width !== null) {
                self._setWidth(o.width);
            }
            if (o.height !== null) {
                self._setHeight(o.height);
            }

            e.addClass(o.css.buttonClasses).addClass(o.css.buttonDefaultClasses);

            if ($.browser.msie === true && $.browser.version.slice(0, 1) === "6") {
                e.addClass(css.buttonClassIE6);
            }
            if (o.centerLabel === true) {
                self._centerLabel();
			}

            if (o.disabled) {
                self._disableButton(); //it should be dettached events too
			} else {
                self._enableButton();
			}
            self._setOnlyIcons();

            /* HTML 5 Properties */
            e.attr("role", "button");
            e.attr("aria-disabled", "false");
            /* //HTML 5 Properties */

            self._attachButtonEvents();

			// M.H. 12 May 2011 - fix bug 74763:
            self.setTitle(o.title);
            return this;
        },

		setTitle: function (title) {
            // M.H. 12 May 2011 - fix bug 74763: add method setTitle - add/remove title attribute
            var e = this.element;

            if (title === false) {
                e.removeAttr('title');
            } else {
                e.attr('title', title);
            }
        },

        widget: function () {
		    return this.element;
	    },

        _isRedirect: function () {
            return this.options.link.href !== null;
        },
        /* render button functions according to tag name of main element of widget */

        _renderDivButton: function () {
            this._setLabel();
        },

        _renderAHref: function () {
            //set link properties if it is set in options            
            this._setLinkOptions(true);
            this._setLabel();
        },

        _renderInput: function () {
            var e = this.element;

            e.attr('value', this.options.labelText);
        },

        _renderButton: function () {
            this._setLabel();
        },

        /* //render button functions according to tag name */
        _disableButton: function () {
            var self = this, e = self.element;
            e.addClass(self.options.css.buttonDisabledClass);

            //we should remove attributes for A because in FF disabled attribute does not work for anchors
            if (e.is('a') === true) {
                e.removeAttr('href');
                e.removeAttr('target');
                e.removeAttr('title');
            } else {
                e.attr('disabled', 'true');
            }
        },

        _enableButton: function () {
            var self = this, e = self.element, o = this.options;

            if (e.hasClass(o.css.buttonDisabledClass)) {
                e.removeClass(o.css.buttonDisabledClass);
            }

            e.removeAttr('disabled');
            if (e.is('a') === true) {
                self._setLinkOptions(true);
            }
        },

        _setLabel: function () {
            var e = this.element,
                o = this.options,
                icons = o.icons,
                css = o.css,
                html = '',
                isSetPrimary = this._isSetPrimaryIcon(),
                isSetSecondary = this._isSetSecondaryIcon(),
                labelText = (o.labelText === null || o.labelText === '') ? e.text() : o.labelText;

            e.attr('title', o.labelText);

            if (e.is('input')) {
                e.attr('value', o.labelText);
                return;
            }

            if (isSetPrimary) {
                html += '<span class="' + css.buttonPrimaryIconClass + ' ' + icons.primary + '" id="' + this._id('_picn') + '"></span>';
            }

            html += '<span class="' + o.css.buttonLabelClass + '" id="' + this._id('_lbl') + '">' + labelText + '</span>';
            if (isSetSecondary) {
                html += '<span class="' + css.buttonSecondaryIconClass + ' ' + icons.secondary + '" id="' + this._id('_sicn') + '"></span>';
            }

            if (isSetPrimary && isSetSecondary && !o.onlyIcons) {
                e.addClass(css.buttonIcons);
            } else if (o.onlyIcons) {
                this._setOnlyIcons();
            } else if (isSetPrimary) {
                e.addClass(css.buttonMainElementPrimaryIconClass);
            } else if (isSetSecondary) {
                e.addClass(css.buttonMainElementSecondaryIconClass);
            } else {
                e.addClass(css.buttonTextOnlyClass);
            }

            e.html(html);
        },

        _setOnlyIcons: function () {
            var e = this.element, css = this.options.css;
            if (this.options.onlyIcons === false) {
                if (e.hasClass(css.buttonIconsOnly)) {
                    e.removeClass(css.buttonIconsOnly);
                }
                if (e.hasClass(css.buttonIconOnly)) {
                    e.removeClass(css.buttonIconOnly);
                }
                if (this._isSetPrimaryIcon() && this._isSetSecondaryIcon()) {
                    e.addClass(css.buttonIcons);
                }
            } else {
                if (this._isSetPrimaryIcon() && this._isSetSecondaryIcon()) {
                    e.addClass(css.buttonIconsOnly);
                } else {
                    e.addClass(css.buttonIconOnly);
                }
            }
        },

        _setLinkOptions: function (isAHref) {
            var self = this, e = self.element, o = this.options;
            //if main element is really isAHref then we should only set its attributes 
            //otherwise we should set as inner data its properties and             
            if (isAHref) {
                //set link properties if it is set in options
                if (o.link !== null && o.link.href !== null) {
                    e.attr('href', o.link.href);
                } else {
                    e.removeAttr('href');
                }

                if (o.link !== null && o.link.target !== null) {
                    e.attr('target', o.link.target);
                } else {
                    e.removeAttr('target');
                }

                if (o.link !== null && o.link.title !== null) {
                    e.attr('title', o.link.title);
                } else {
                    e.removeAttr('title');
                }
            }
        },

        /* //render button */
        _setWidth: function (value) {
            var e = this.element;

            if (value === null) {
                e.css('width', '');
            } else {
                e.css('width', value);
            }
        },

        _setHeight: function (value) {
            var e = this.element;
            if (value === null) {
                e.css('height', '');
            } else {
                e.css('height', value);
            }
        },

        _setOption: function (key, value) {
            // Particular Modifier
            var e = this.element,
                self = this;

            $.Widget.prototype._setOption.apply(this, arguments);

            switch (key) {
			case "width":
				self._setWidth(value);
				break;
			case "height":
				self._setHeight(value);
				break;
			case "link":
				self._setLinkOptions(e.is('a') === true);
				break;
			case "disabled":
                value = Boolean(value);

                if (value === true) {
					self._disableButton();
				} else {
                    self._enableButton();
				}
				break;
			case "labelText":
                self._setLabel();
				break;
			case "centerLabel":
				value = Boolean(value);
				if (value) {
					self._centerLabel();
				} else {
					self._removeCenterLabel();
				}
				break;
            case "onlyIcons":
                value = Boolean(value);
                self._setOnlyIcons();
                break;
            case "icons":
                self._setLabel();
                break;
			// M.H. 12 May 2011 - fix bug 74763 - add option for title
			case "title":
				self.setTitle(value);
				break;
			default:
				break;
            }
        },

        _centerLabel: function () {
            var self = this,
                e = self.element,
                l = $('#' + self._id('_lbl')),
				left = (e.width() - l.width()) / 2,
                top = (e.height() - l.height()) / 2;
            l.css({ position: 'relative', top: top + 'px', left: left + 'px' });
        },

        _removeCenterLabel: function () {
            //just removes css properties set from _centerLabel
            var self = this,
                l = $('#' + self._id('_lbl'));

            if (l.length > 0) {
                l.css({ position: '', top: '', left: '' });
            }
        },

        _dettachEvents: function () {
            var self = this, e = self.element;

            this._attached = false;
            e.unbind(this._events);
            return;
        },

        /* Event Functions */
        _onMouseOver: function (event) {
            //var self = event.data.self;
			var noCancel;
            if (this.options.disabled === true) {
                return;
            }

			noCancel = this._trigger('mouseover', event);

			if (noCancel) {
				this.element.addClass(this.options.css.buttonHoverClasses);
			}
        },

        _onMouseOut: function (event) {
            var self = this, e = self.element, o = this.options, noCancel;
            if (o.disabled === true) {
                return;
            }
			noCancel = self._trigger('mouseout', event);

			if (noCancel) {
				e.removeClass(o.css.buttonHoverClasses);
			}
        },

        _onClick: function (event) {
            var e = this.element, self = this, o = this.options, noCancel;

            if (o.disabled === true) {
                return;
            }

			noCancel = self._trigger('click', event);
			if (noCancel) {
				this.element.removeClass(o.css.buttonHoverClasses);
				//if element is link and is not a
				if (self._isRedirect() === true && e.is('a') === false) {
					if (o.link.target === '_blank') {
						window.open(o.link.href);
					} else {
						window.location = o.link.href;
					}
				}
			}
        },

        _onMouseDown: function (event) {
            var e = this.element, o = this.options, noCancel;

            if (o.disabled === true) {
                return;
            }

			noCancel = this._trigger('mousedown', event);
			if (noCancel) {
				e.removeClass(o.css.buttonHoverClasses);
				e.addClass(o.css.buttonActiveClasses);
			}
        },

        _onMouseUp: function (event) {
            var o = this.options, noCancel;

            if (o.disabled === true) {
                return;
            }
			noCancel = this._trigger('mouseup', event);

			if (noCancel) {
				this.element.removeClass(o.css.buttonHoverClasses);
				this.element.removeClass(o.css.buttonActiveClasses);
            }
        },

        _onFocus: function (event) {
            var o = this.options, noCancel;

            if (o.disabled === true) {
                return;
            }
			noCancel = this._trigger('focus', event);

			if (noCancel) {
				this.element.addClass(o.css.buttonFocusClasses);
            }
        },

        _onBlur: function (event) {
            var o = this.options, noCancel;

            if (o.disabled === true) {
                return;
            }
			noCancel = this._trigger('blur', event);

			if (noCancel) {
				this.element.removeClass(o.css.buttonFocusClasses);
            }
        },

		// M.H. 22 Nov. 2011 Fix for bug 84440
		_onKeyDown: function (event) {
			var o = this.options;

            if (o.disabled === true) {
                return;
            }
			this._trigger('keydown', event);
		},

        _attachButtonEvents: function () {
            var self = this,
                e = self.element;

            //already attached - we should not attached events twice
            if (this._attached === true) {
                return;
            }
            this._attached = true;
            //e.bind('mouseover', {self: self}, self._onMouseOver)
            this._events = {
                mouseover: function (e) {
					self._onMouseOver(e, self);
				},
                click: function (e) {
					self._onClick(e);
				},
                mouseout: function (e) {
					self._onMouseOut(e);
				},
                mousedown: function (e) {
					self._onMouseDown(e);
				},
                mouseup: function (e) {
					self._onMouseUp(e);
				},
                focus: function (e) {
					self._onFocus(e);
				},
                blur: function (e) {
					self._onBlur(e);
				},
				// M.H. 22 Nov. 2011 Fix for bug 84440
				keydown: function (e) {
					self._onKeyDown(e);
				}
            };
            e.bind(this._events);
        },

        /************** Helper Functions *******************/
        _isSetPrimaryIcon: function () {
            var primary = this.options.icons.primary, isSet = false;

            if (primary !== undefined && primary !== null && typeof primary !== undefined) {
                isSet = true;
            }

            return isSet;
        },

        _isSetSecondaryIcon: function () {
            var secondary = this.options.icons.secondary, isSet = false;

            if (secondary !== undefined && secondary !== null && typeof secondary !== undefined) {
                isSet = true;
            }

            return isSet;
        },

        _setAttribute: function (e, attr, attrName) {
            if (attr !== undefined && attr !== '' && attr !== null) {
                e.attr(attrName, attr);
            } else {
                e.removeAttr(attrName);
            }
        },

        /************** //Helper Functions *******************/

        destroy: function () {
            this._dettachEvents();
            this._rollbackInitValues();

            $.Widget.prototype.destroy.apply(this, arguments);
        },


        /**************************** Function which cache and rollback element style - need for destroy function  ***************************************/
        _getInitValues: function () {
            //cache all properties 
            // on destroy the widget will rollback this settings
            var e = this.element;

            this._innerHTML = e.html();
            this._cssClasses = e.attr('class');
            this._role = e.attr('role');

            // if e is anchor
            this._href = e.attr('href');
            this._title = e.attr('title');
            this._target = e.attr('target');

            this._width = e.attr('width');
            this._height = e.attr('height');
            this._disabled = e.attr('disabled');

            this._value = e.val();//in case elemen is input type="button|submit|"
        },

        _rollbackInitValues: function () {
            var e = this.element;
            e.html(this._innerHTML);

            if (e.is('a')) {
                this._setAttribute(e, this._href, 'href');

                this._setAttribute(e, this._target, 'target');
            } else if (e.is('input')) {
                e.val(this._value);
            }

            this._setAttribute(e, this._title, 'title');

            this._setAttribute(e, this._width, 'width');
            this._setAttribute(e, this._height, 'height');

            this._setAttribute(e, this._cssClasses, 'class');
            this._setAttribute(e, this._role, 'role');
            this._setAttribute(e, this._disabled, 'disabled');
        }
    });
    $.extend($.ui.igButton, { version: '<build_number>' });

	$.widget("ui.igTooltip", {
		css: {
			baseClasses: "ui-widget ui-igtooltip",
			arrowImageBaseClass: "ui-igtooltip-arrow-"
		},

		options: {
			text: '',
			arrowLocation: 'top'
		},

		_setOption: function (key, value) {
			$.Widget.prototype._setOption.apply(this, arguments);
			switch (key) {
			case 'text':
				$('div.ui-widget-content', this.element).html(value);
				break;
			case 'arrowLocation':
				$('div', this.element).remove(); // destroy tool tip and render new one.
				this._renderTooltip();
				break;
			}
		},

		_create: function () {
			if (this.element.is('div')) {
				this._renderTooltip();
				this.element.addClass(this.css.baseClasses);
			}
		},

		_renderTooltip: function () {
			switch (this.options.arrowLocation) {
			case 'top':
				this._createArrowDiv();
				this._createContentDiv();
				break;
			case 'bottom':
				this._createContentDiv();
				this._createArrowDiv();
				break;
			case 'left':
				break;
			case 'right':
				break;
			}
		},

		_createContentDiv: function () {
			var t = (this.options.text && this.options.text.length > 0) ? this.options.text : '';
			$('<div class="ui-widget-content ui-corner-all">' + t + '</div>').appendTo(this.element);
		},

		_createArrowDiv: function () {
			$('<div class="' + this.css.arrowImageBaseClass + this.options.arrowLocation + '"></div>').appendTo(this.element);
		},

		destroy: function () {
			this.element.children().remove();
			this.element.removeClass(this.css.baseClasses);
		}
    });
    $.extend($.ui.igTooltip, {version: '<build_number>'});
	$.widget("ui.igToolbar", {
		options: {
			height: null,
			width: null,
			allowCollapsing: true,
			collapseButtonIcon: 'ui-igbutton-all-caps', //a css class
			name: '',
			items: [
			]
		},
		events: {
			toolbarButtonClick: "toolbarButtonClick",
			toolbarComboOpening: "toolbarComboOpening",
			toolbarComboClosing: "toolbarComboClosing",
			toolbarMouseDown: "toolbarMouseDown",
			toolbarCustomItemClick: "toolbarCustomItemClick",
			itemRemoved: "itemRemoved",
			itemAdded: "itemAdded",
			collapsed: "collapsed",
			itemDisable: "itemDisable",
			itemEnabled: "itemEnabled"
		},
		css: {
			toolbarWidget: "ui-widget ui-widget-content ui-igtoolbar ui-corner-all",
			toolbarWrapperConteiner: "ui-widget ui-widget-content ui-igtoolbar ui-corner-all",
			toolbarCollapsedButton: "ui-state-default ui-igbutton-all-caps",
			igToolbarSeparator: "ig-toolbar-separator ui-widget-content"
		},
		_init: function () {
			this.cnt++;
		},
		_id: function (id) {
			return this.element[0].id + id;
		},

		widget: function () {
			return this.element;
		},
		_render: function () {
			var self = this,
				o = this.options,
				collapseBtnHtml =
					'<div id="' + this._id('_collapseButton') + '" class="ui-igbutton"></div>',
				buttnosHtml = '<span id="' + this._id('_toolbar_buttons') + '" style="display:inline-block"></span>';

			this.element.addClass(this.css.toolbarWidget);
			this.element.width(this.options.width);
			this.element.height(this.options.height);

			this.collapseBtn = $('<div id="' + this._id('_collapseButton') + '"></div>')
				.appendTo(this.element).igToolbarButton({
					"onlyIcons": true,
					"labelText": "&nbsp;",
					"title": "Collapse",
					"icons": {
						"primary": o.collapseButtonIcon
					},
					width: 18,
					height: 18,
					click: function () {
						if (o.allowCollapsing) {
							self.buttonsList.effect('blind', {direction: 'left', mode: 'toggle'});
						}
					}
				});
			this.toolbarBody = this.element.find('#' + this._id('_toolbar'));

			this.buttonsList = $('<span id="' + this._id('_toolbar_buttons') + '" style="display:inline-block"></span>')
				.appendTo(this.element);
		},
		_create: function () {
			this._render();
			this._createItems();
			this._attachEvents();

			return this;
		},
		_setOption: function (name, value) {
			$.Widget.prototype._setOption.apply(this, arguments);

			switch (name) {
			case 'allowCollapsing':
				this.options.allowCollapsing = value;
				break;
			case 'collapseButtonIcon':
				this._setCollapseButtonIcon();
				break;
			case 'items':
				this._updateItems(value);
				break;
			}
		},
		_isSelectedAction: function (el, props) {
			if (props.value) {
				el.addClass("ui-state-active");
			}
		},
		_tooltipAction: function (el, props, itemOptionObj) {
			if (itemOptionObj !== undefined) {
				itemOptionObj.title = props.value;
			} else {
				el.igToolbarButton("option", "title", props.value);
			}
		},
		_buttonIconAction: function (el, props, itemOptionObj) {
			if (itemOptionObj !== undefined) {
				itemOptionObj.icons = {primary: props.value};
			} else {
				el.igToolbarButton("option", "icons", {primary: props.value});
			}
		},
		_comboDataSourceAction: function (el, props, itemOptionObj) {
			if (itemOptionObj !== undefined) {
				itemOptionObj.dataSource = props.value;
			} else {
				el.igCombo("option", "dataSource", props.value);
			}
		},
		_createItems: function () {
			var o = this.options,
				i,
				self = this,
				itemProps = {},
				newItem,
				tbItemsHash = {
					button: "igToolbarButton",
					combo: "igCombo",
					splitButton: "igSplitButton"
				},
				tbItemsPropsTraversing = function (key, property) {
					var scope = o.items[i].scope || self;
					if (property.action !== undefined && $.isFunction(scope[property.action])) {
						scope[property.action](newItem, property, itemProps);
						return;
					}
					itemProps[key] = property.value;
				};
			this.buttonsList.empty();
			for (i = 0; i < o.items.length; i++) {
				itemProps = {};
				newItem = (o.items[i].callbackRenderer() || $('<div></div>'))
					.attr("id", this._id("_item_" + o.items[i].name)).appendTo(this.buttonsList);

				$.each(o.items[i].getProperties(), tbItemsPropsTraversing);

				if (tbItemsHash.hasOwnProperty(o.items[i].type)) {
					newItem[tbItemsHash[o.items[i].type]](itemProps);
					continue;
				}
				// newItem.appendTo(this.buttonsList);
			}
		},
		_spltBtnTooltipAction: function (el, props) {
			
		},
		_updateItems: function (items) {
			var o = this.options,
				updProps,
				i,
				j,
				item,
				scope,
				el,
				key; //TODO Check this!!

			for (i = 0; i < items.length; i++) {
				updProps = items[i].getUpdatedProperties();
				el = this.getItem(items[i].name);
				scope = o.items[i].scope || this;
				for (j = 0; j < updProps.length; j++) {
					if (updProps[j].action !== undefined && $.isFunction(scope[updProps[j].action])) {
						scope[updProps[j].action](el, updProps[j]);
						continue;
					}
					if (items[i] instanceof $.ig.igToolbarButtonDescriptor) {
						el.igToolbarButton("option", key, updProps[j]);
					}

					if (o.items[i] instanceof $.ig.igToolbarComboDescriptor) {
						el.igCombo("option", key, updProps[j]);
					}
				}
			}
		},
		_getWidgetType: function (el) {
			var data = el.data(),
				i;
			for (i in data) {
				if (data.hasOwnProperty(i) && data[i].widgetName) {
					return data[i].widgetName;
				}
			}
		},
		_isWidgetSupported: function (name) {
			var i;
			for (i = 0; i < this.supportedWidgets.length; i++) {
				if (this.supportedWidgets[i].name === name) {
					return true;
				}
			}
		},
		_attachEvents: function () {
			var o = this.options,
				self = this,
				events = this.events,
				triggeredEvent;

			this.element.children().delegate(".ui-widget", "igtoolbarbuttonmousedown igcombodropdownclosing igsplitbuttonclick", function (e, ui) {
				var selectedItemValue,
					selectedItemIndex = self.buttonsList.children().index($(e.target));
				if (!$(e.target).hasClass("ui-widget")) {
					return;
				}
				switch (e.type) {
					case 'igcombodropdownclosing':
						selectedItemValue = $(e.target).igCombo("option", "selectedItems")[0].value;
						triggeredEvent = self.events.toolbarComboClosing;
						break;
					case 'igtoolbarbuttonmousedown':
						triggeredEvent = self.events.toolbarButtonClick;
						break;
					default:
						triggeredEvent = self.events.toolbarCustomItemClick;
						break;
				}
				e.stopPropagation();
				self._trigger(triggeredEvent, e, {
					name: o.items[selectedItemIndex].name,
					value: selectedItemValue,
					itemIndex: selectedItemIndex,
					position: $(e.target).offset(),
					handler: o.items[selectedItemIndex].handler.call(o.items[selectedItemIndex]),
					scope: o.items[selectedItemIndex].getProperty("scope"),
					itemProperties: o.items[selectedItemIndex].getProperties()
				});
			});

			this.element.bind(events.collapsed, function () {
				self.collapseBtn.click();
			});
		},
		getItem: function (index) {
			if (!isNaN(parseInt(index, 10))) {
				return this.buttonsList.eq(index);
			} else if (typeof index === "string") {
				return this.buttonsList.find('#' + this._id("_item_" + index));
			}
		},
		addItem: function (item) {
			if (this._isWidgetSupported(item.type)) {
				this.options.items.push(item);
				this._createItems();
				this._trigger(this.events.itemAdded);
			}
		},
		removeItem: function (index) {
			this.buttonsList.eq(index).remove();
			this._trigger(this.events.itemremoved);
		},
		disableItem: function (index, disabled) {
			var item = this.getItem(index),
				widgetType = this._getWidgetType(item);
			if (widgetType) {
				item[this._getWidgetType(item)]("option", "disabled", disabled);
				this._trigger(this.events.itemDisable, {isDisabled: disabled});
			}
		},
		activateItem: function (index, activated) {
			if (activated) {
				this.getItem(index).addClass("ui-state-active");
			} else {
				this.getItem(index).removeClass("ui-state-active");
			}
			this._trigger(this.events.itemActivated, {isActivated: activated});
		},
		deactivateAll: function () {
			this.buttonsList.find(".ui-state-active").removeClass("ui-state-active");
		},

		_setCollapseButtonIcon: function () {
			if (this.options.collapseButtonIcon) {
				this.collapseBtn.switchClass('ui-icon-triangle-1-w', this.options.collapseButtonIcon);
			}
		},
		destroy: function () {
			$.Widget.prototype.destroy.apply(this, arguments);

			this.element.undelegate();
			this.element.unbind();
			this.element.removeClass(this.css.toolbarWrapperConteiner)
				.find("#" + this._id("_toolbar")).removeClass(this.css.toolbarWidget).end()
				.find("#" + this._id("_collapseButton")).removeClass(this.css.toolbarCollapsedButton).end();
			this.buttonsList
				.find(".ui-igbutton").igButton("destroy").end()
				.find(".ui-igcombo").igCombo("destroy");
			delete this.buttonsList;
			delete this.collapseBtn;
			delete this.toolbarBody;
		}
	});
	$.ig = $.ig || {};
	$.ig.igToolbarItemBaseDescriptor = Class.extend({
		settings: {
			width: null,
			height: null,
			props: {
				scope: {
					value: null
				}
			}
		},
		_updatedProperties: [],
		init: function (item) {
			this.settings = $.extend(true, {}, this.settings, item);
			this.name = item.name;
			this.type = item.type;
			if (this.settings.scope) {
				this.settings.props.scope = this.settings.scope;
			}
		},
		updateProperty: function (name, value) {
			this.settings.props[name].value = value;
			this._updatedProperties.push(this.settings.props[name]);
		},
		getProperty: function (name) {
			return this.settings.props[name];
		},
		getUpdatedProperties: function () {
			return this._updatedProperties;
		},
		getProperties: function () {
			return this.settings.props;
		},
		callbackRenderer: function () {
			if (this.settings.callbackRenderer && $.isFunction(this.settings.callbackRenderer)) {
				return this.settings.callbackRenderer();
			}
		},
		handler: function () {
			return this.settings.handler;
		}
	});

	$.ig.igToolbarButtonDescriptor = $.ig.igToolbarItemBaseDescriptor.extend({
		settings: {
			props: {
				onlyIcons: {
					value: true
				},
				labelText: {
					value: "&nbsp;"
				}
			}
		},
		init: function (item) {
			this._super(item);
		}
	});
	$.ig.igToolbarSplitButtonDescriptor = $.ig.igToolbarItemBaseDescriptor.extend({
		settings: {
			props: {
				items: []
			}
		},
		init: function (item) {
			this._super(item);
		}
	});
	$.ig.igToolbarComboDescriptor = $.ig.igToolbarItemBaseDescriptor.extend({
		settings: {
			props: {
				enableCheckboxes: {
					value: false
				},
				selectedItems: {
					value: [{index: 0}]
				},
				enableClearButton: {
					value: false
				},
				dataSource: {
					value: null
				}
			}
		},
		init: function (item) {
			this._super(item);
			if (this.settings.dataSource) {
				this.settings.props.dataSource.value = this.settings.dataSource;
			}
		}
	});
	$.widget("ui.igToolbarButton", $.ui.igButton, {
		options: {
			allowToggling: true,
			isSelected: false
		},
		_setOption: function (name, value) {
			$.ui.igButton.prototype._setOption.apply(this, arguments);

			if (name === "allowToggling") {
				this._setToggling(value);
			}
		},
		_init: function () {
			$.ui.igButton.prototype._init.apply(this);
			this._isToggled = false;
			this._setToggling(this.options.allowToggling);
		},

		_setToggling: function (value) {
			var o = this.options,
				self = this;
			o.allowToggling = value;
			if (o.allowToggling && this.element.data("events").mouseup) {
				this.element.unbind("mouseup");
				this.element.bind("mousedown", function () {
					if (o.isSelected) {
						self.element.removeClass("ui-state-active");
					}
					o.isSelected = !o.isSelected;
				});
			} else if (!o.allowToggling && !this.element.data("events").mouseup) {
				this.element.bind("mouseup", this._events.mouseup);
				this.element.unbind("mousedown");
				this.element.bind("mousedown", this._events.mousedown);
			}
		},
		toggle: function () {
			var self = this, e = self.element, o = this.options;
			if (o.disabled === true || o.allowToggling === false) {
				return;
			}
			o.isSelected = false;
			e.toggleClass("ui-state-active");
		}
	});
	/*
		uiMouseWrapper that exposes the ui.mouse widget's functionality with events
	*/
	$.widget("ui.mouseWrapper", $.ui.mouse, {
		options: {
			cancel: ':input,option',
			distance: 1,
			delay: 0
		},
		events: {
			start: "start",
			drag: "drag",
			stop: "stop",
			capture: "capture"
		},
		_create: function () {
			var self = this,
				originalMouseDown = this._mouseDown;

			if ($.browser.msie && $.browser.version.slice(0, 1) === '9') {
				//A.Y. required to fix bug 92472. 
				//Which is also a know jQuery UI 1.8.16 bug that is reproducable in Sortable plugin. (http://bugs.jqueryui.com/ticket/7519)

				//overwrite original _mouseDown with our function
				this._mouseDown = function (event) {
					var originalPreventDefault = event.preventDefault,
						result;

					//replace the event's preventDefault with an empty function
					//making it imposible to prevent the default
					event.preventDefault = function () { };

					//apply the "original this" and the arguments to the original _mouseDown
					result = originalMouseDown.apply(self, [event]);

					//return the event to its original state
					event.preventDefault = originalPreventDefault;

					return result;
				};
			}

			this._mouseInit();
		},
		destroy: function () {
			this._mouseDestroy();
			return this;
		},
		_mouseStart: function (event) {
			return this._trigger(this.events.start, event);
		},
		_mouseDrag: function (event) {
			return this._trigger(this.events.drag, event);
		},
		_mouseStop: function (event) {
			return this._trigger(this.events.stop, event);
		},
		_mouseCapture: function (event) {
			return this._trigger(this.events.capture, event);
		}
	});
}(jQuery));
