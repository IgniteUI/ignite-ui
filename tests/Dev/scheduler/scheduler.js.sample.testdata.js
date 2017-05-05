/*!@license
* Infragistics.Web.ClientUI scheduler.js.sample.testdata.js <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
* Depends:
*     jquery-1.4.4.js
*     jquery.ui.core.js
*     jquery.ui.widget.js
*     infragistics.util.js
*     infragistics.ext_core.js
*     infragistics.ext_collections.js
*     infragistics.ext_collectionsExtended.js
*     infragistics.ext_io.js
*     infragistics.ext_text.js
*     infragistics.ext_web.js
*     infragistics.scheduler.core.js
*     infragistics.dv_core.js
*     infragistics.dv_jquerydom.js
*     infragistics.ext_ui.js
*/
/*<BeginHeader/>*/
(function (factory) {
	if (typeof define === 'function' && define.amd) {
		define( [
			'./infragistics.util',
			'./infragistics.ext_core',
			'./infragistics.ext_collections',
			'./infragistics.ext_collectionsExtended',
			'./infragistics.ext_io',
			'./infragistics.ext_text',
			'./infragistics.ext_web',
			'./infragistics.scheduler.core',
			'./infragistics.dv_core',
			'./infragistics.dv_jquerydom',
			'./infragistics.ext_ui'
		], factory );
	} else {
		factory(igRoot);
	}
}
(function($) {
/*<EndHeader/>*/
$.ig = $.ig || {};
var $$t = {};
$.ig.$currDefinitions = $$t;
$.ig.util.bulkDefine([
"AppointmentDataGenerator:a",
"Object:b",
"Type:c",
"Boolean:d",
"ValueType:e",
"Void:f",
"IConvertible:g",
"IFormatProvider:h",
"Number:i",
"String:j",
"IComparable:k",
"Number:l",
"IComparable$1:m",
"IEquatable$1:n",
"Number:o",
"Number:p",
"Number:q",
"NumberStyles:r",
"Enum:s",
"Array:t",
"IList:u",
"ICollection:v",
"IEnumerable:w",
"IEnumerator:x",
"NotSupportedException:y",
"Error:z",
"Number:aa",
"String:ab",
"StringComparison:ac",
"RegExp:ad",
"CultureInfo:ae",
"DateTimeFormatInfo:af",
"Calendar:ag",
"Date:ah",
"Number:ai",
"DayOfWeek:aj",
"DateTimeKind:ak",
"CalendarWeekRule:al",
"NumberFormatInfo:am",
"CompareInfo:an",
"CompareOptions:ao",
"IEnumerable$1:ap",
"IEnumerator$1:aq",
"IDisposable:ar",
"StringSplitOptions:as",
"Number:at",
"Number:au",
"Number:av",
"Number:aw",
"Number:ax",
"Number:ay",
"Assembly:az",
"Stream:a0",
"SeekOrigin:a1",
"RuntimeTypeHandle:a2",
"MethodInfo:a3",
"MethodBase:a4",
"MemberInfo:a5",
"ParameterInfo:a6",
"TypeCode:a7",
"ConstructorInfo:a8",
"PropertyInfo:a9",
"ArgumentException:ba",
"List$1:bb",
"IList$1:bc",
"ICollection$1:bd",
"IArray:be",
"Script:bf",
"IArrayList:bg",
"Array:bh",
"CompareCallback:bi",
"MulticastDelegate:bj",
"IntPtr:bk",
"Func$3:bl",
"Action$1:bm",
"Comparer$1:bn",
"IComparer:bo",
"IComparer$1:bp",
"DefaultComparer$1:bq",
"Comparison$1:br",
"ReadOnlyCollection$1:bs",
"Predicate$1:bt",
"NotImplementedException:bu",
"AppointmentDataObjectBase:bv",
"PropertyChangedEventHandler:bw",
"PropertyChangedEventArgs:bx",
"Delegate:by",
"Interlocked:bz",
"Debug:b0",
"Guid:b1",
"IFormattable:b2",
"ArgumentNullException:b3",
"FormatException:b4",
"SystemException:b5",
"IndexOutOfRangeException:b6",
"Random:b7",
"Math:b8",
"AppointmentDataObjectFactory:b9",
"AppointmentDataObjectDifferentPropNamesWithNotify:ca",
"AppointmentDataObjectDifferentPropNames:cb",
"INotifyPropertyChanged:cc",
"AppointmentDataObjectWithNotify:cd",
"AppointmentDataObject:ce",
"ResourceDataObject:cf",
"ResourceDataGenerator:cg",
"AppointmentDataObjectNoParameterlessCtor:ch",
"StringBasedAppointmentDataObject:ci",
"IntegerBasedAppointmentDataObject:cj",
"DataSourceFactory:ck",
"scheduler.ScheduleDataSource:cl",
"DateTimeFormatProvider:cm",
"JSDateTimeFormatProvider:cn",
"DateTimeFormatter:co",
"DefaultDateTimeFormatInfo:cp",
"MonthDateFormat:cq",
"NumericDateFormat:cr",
"WeekdayDateFormat:cs",
"StringBuilder:ct",
"Environment:cu",
"DefaultDateTimeFormatProvider:cv",
"DefaultDateTimeFormatProviderBase:cw",
"Dictionary$2:cx",
"IDictionary$2:cy",
"IDictionary:cz",
"IEqualityComparer$1:c0",
"EqualityComparer$1:c1",
"IEqualityComparer:c2",
"DefaultEqualityComparer$1:c3",
"InvalidOperationException:c4",
"KeyValuePair$2:c5",
"Thread:c6",
"ThreadStart:c7",
"Func$2:c8",
"FormatOptionBase:c9",
"DateFormatPart:da",
"MonthFormat:db",
"YearFormat:dc",
"DayOfWeekFormat:dd",
"WeekdayFormatOption:de",
"MonthFormatOption:df",
"YearFormatOption:dg",
"NumericFormatOptionBase:dh",
"DayFormatOption:di",
"HourFormatOption:dj",
"MinuteFormatOption:dk",
"SecondFormatOption:dl",
"MonthNameFormat:dm",
"DateUtils:dn",
"DayOfWeekIterator:dp",
"scheduler.DataErrorEventHandler:dq",
"scheduler.DataErrorEventArgs:dr",
"EventArgs:ds",
"scheduler.DataError:dt",
"scheduler.DataSourceOperation:du",
"AppointmentsChangedEventHandler:dv",
"AppointmentsChangedEventArgs:dw",
"NotifyCollectionChangedAction:dx",
"scheduler.DateTimeRange:dy",
"ResourcesChangedEventHandler:dz",
"ResourcesChangedEventArgs:d0",
"scheduler.ScheduleResource:d1",
"scheduler.DataBindableItemBase:d2",
"scheduler.ObservableObject:d3",
"Nullable$1:d4",
"Color:d5",
"scheduler.DayOfWeekSettingsCollection:d6",
"scheduler.DayOfWeekSettings:d7",
"scheduler.WorkingHoursCollection:d8",
"scheduler.TimeRange:d9",
"ArgumentOutOfRangeException:ea",
"TimeRangeComparer:eb",
"Action$2:ec",
"Utils:ed",
"ObservableCollection$1:ee",
"INotifyCollectionChanged:ef",
"NotifyCollectionChangedEventHandler:eg",
"NotifyCollectionChangedEventArgs:eh",
"scheduler.SchedulerElementRole:ei",
"scheduler.SchedulerViewMode:ej",
"scheduler.AppointmentProperty:ek",
"scheduler.ScheduleResourceProperty:el",
"Convert:em",
"LocalizationUtils:en",
"SR:eo",
"Action$3:ep",
"AppointmentPropertyChangedEventHandler:eq",
"AppointmentPropertyChangedEventArgs:er",
"ActivityChangedEventArgs$2:es",
"scheduler.Appointment:et",
"scheduler.ActivityBase:eu",
"IActivityDataObject:ev",
"scheduler.DateRecurrence:ew",
"scheduler.DateRecurrenceFrequency:ex",
"scheduler.RulesCollection:ey",
"scheduler.SubsetRecurrenceRule:ez",
"scheduler.DateRecurrenceRuleBase:e0",
"DateRecurrenceState:e1",
"DateRecurrenceCache:e2",
"RecurrenceInfo:e3",
"RecurrenceUtils:e4",
"RecurrenceCalendarHelper:e5",
"CalendarHelper:e6",
"CalendarExtensions:e7",
"DayOfWeekFlags:e8",
"DateRecurrenceRange:e9",
"scheduler.MonthOfYearRecurrenceRule:fa",
"DateRecurrenceEnumerable:fb",
"DateRecurrenceEnumerator:fc",
"scheduler.DayOfMonthRecurrenceRule:fd",
"scheduler.DayOfWeekRecurrenceRule:fe",
"scheduler.DayOfYearRecurrenceRule:ff",
"scheduler.WeekOfYearRecurrenceRule:fg",
"Stack$1:fh",
"ReverseArrayEnumerator$1:fi",
"DateRecurrenceRunningState:fj",
"DateRecurrenceSubsetInfo:fk",
"HashSet$1:fl",
"DateRecurrenceParser:fm",
"HourRecurrenceRule:fn",
"scheduler.MinuteRecurrenceRule:fo",
"scheduler.SecondRecurrenceRule:fp",
"scheduler.DateRecurrenceParseError:fq",
"scheduler.AppointmentOperationResult:fr",
"scheduler.ActivityOperationResult$1:fs",
"scheduler.OperationResultBase:ft",
"scheduler.OperationStatus:fu",
"EventHandler$1:fv",
"scheduler.ActivityOperation:fw",
"ResourcePropertyChangedEventHandler:fx",
"ResourcePropertyChangedEventArgs:fy",
"ActivityCountQueryResult:fz",
"scheduler.DateQueryResultBase:f0",
"scheduler.DateRangeQueryResultBase:f1",
"Utilities:f2",
"FontInfo:f3",
"FontUtil:f4",
"DomRenderer:f5",
"DomWrapper:f6",
"DomWrapperPosition:f7",
"Action:f8",
"INormalizedEvent:f9",
"CanvasContext2D:ga",
"CanvasContext:gb",
"TextMetrics:gc",
"ImageData:gd",
"CanvasElement:ge",
"Element:gf",
"ElementAttributeCollection:gg",
"ElementCollection:gh",
"WebStyle:gi",
"ElementNodeType:gj",
"document:gk",
"EventListener:gl",
"IElementEventHandler:gm",
"ElementEventHandler:gn",
"ElementAttribute:go",
"Gradient:gp",
"RenderingContext:gq",
"IRenderer:gr",
"Rectangle:gs",
"Shape:gt",
"FrameworkElement:gu",
"UIElement:gv",
"DependencyObject:gw",
"Dictionary:gx",
"DependencyProperty:gy",
"PropertyMetadata:gz",
"PropertyChangedCallback:g0",
"DependencyPropertyChangedEventArgs:g1",
"DependencyPropertiesCollection:g2",
"UnsetValue:g3",
"Binding:g4",
"PropertyPath:g5",
"Transform:g6",
"Visibility:g7",
"Style:g8",
"Brush:g9",
"DoubleCollection:ha",
"Rect:hb",
"Size:hc",
"Point:hd",
"Path:he",
"Geometry:hf",
"GeometryType:hg",
"TextBlock:hh",
"Polygon:hi",
"PointCollection:hj",
"Polyline:hk",
"DataTemplateRenderInfo:hl",
"DataTemplatePassInfo:hm",
"ContentControl:hn",
"Control:ho",
"Thickness:hp",
"HorizontalAlignment:hq",
"VerticalAlignment:hr",
"DataTemplate:hs",
"DataTemplateRenderHandler:ht",
"DataTemplateMeasureHandler:hu",
"DataTemplateMeasureInfo:hv",
"DataTemplatePassHandler:hw",
"Line:hx",
"DeviceUtils:hy",
"RectData:hz",
"IVisualData:h0",
"scheduler.DateQueryResult:h1",
"scheduler.AppointmentQueryResult:h2",
"scheduler.ActivityQueryResult$1:h3",
"scheduler.ScheduleListDataSource:h4",
"JSItemsSourceProxy:h5",
"JSIGDataSourceWrapper:h6",
"ScheduleResourceStorage:h7",
"ScheduleResourceStorageTable:h8",
"ScheduleResourceStorageList:h9",
"AppointmentRecurrenceManager:ia",
"RecurrenceManager:ib",
"RecurrenceStorageManager$1:ic",
"RecurrenceStorage$1:id",
"RecurrenceStorageTable$1:ie",
"RecurrenceStorageList$1:ig",
"ActivityRecurrence:ih",
"ListModificationManager:ii",
"PendingOperation$1:ij",
"JSAppointmentListModificationManager:ik",
"JSListModificationManager:il",
"scheduler.DataSourceError:im",
"ActivityTree:io",
"YearNode:ip",
"MonthNode:iq",
"DayNode:ir",
"ActivityStorage:is",
"ActivityStorageList:it",
"ActivityStorageHashSet:iu",
"DataObjectWrapper:iv",
"scheduler.DataObjectPropertyAccessError$1:iw",
"scheduler.SchedulePropertyMappingsCollection$1:ix",
"scheduler.SchedulePropertyMapping$1:iy",
"PropertyAccessor:iz",
"JSPropertyAccessor:i0",
"scheduler.AppointmentPropertyMappingsCollection:i1",
"scheduler.AppointmentPropertyMapping:i2",
"scheduler.ResourcePropertyMappingsCollection:i3",
"scheduler.ResourcePropertyMapping:i4",
"scheduler.DataObjectModificationError$1:i5",
"ActivitySortComparer:i6",
"scheduler.InvalidPropertyMappingError$1:i7",
"scheduler.IncompletePropertyMappingsError$1:i8",
"Func$4:i9",
"AbstractEnumerable:ja",
"Func$1:jb",
"AbstractEnumerator:jc",
"GenericEnumerable$1:jd",
"GenericEnumerator$1:je"]);
/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataGenerator" />*/

$.ig.util.defType('AppointmentDataGenerator', 'Object', {
	__itemCount: 0,
	__resourceCount: 0,
	__minDate: new Date(),
	__maxDate: new Date(),
	__list: null,
	init: function (initNumber, itemCount, resourceCount, implementsINotifyPropertyChanged, hasDifferentPropertyNames, hasRecurrences) {
		if (initNumber > 0) {
			switch (initNumber) {
				case 1:
					this.init1.apply(this, arguments);
					break;
			}
			return;
		}
		$.ig.AppointmentDataGenerator.prototype.init1.call(this, 1, $.ig.Date.prototype.addMonths($.ig.Date.prototype.today(), -1), $.ig.Date.prototype.addMonths($.ig.Date.prototype.today(), 1), itemCount, resourceCount, implementsINotifyPropertyChanged, hasDifferentPropertyNames, hasRecurrences);
	},
	init1: function (initNumber, minDate, maxDate, itemCount, resourceCount, implementsINotifyPropertyChanged, hasDifferentPropertyNames, hasRecurrences) {
		this.__itemCount = 0;
		this.__resourceCount = 0;
		$.ig.Object.prototype.init.call(this);
		if (resourceCount > itemCount) {
			throw new $.ig.ArgumentException(1, "Can't have more resources than appointments.");
		}
		this.__minDate = minDate;
		this.__maxDate = maxDate;
		this.__itemCount = itemCount;
		this.__resourceCount = resourceCount;
		this.implementsINotifyPropertyChanged(implementsINotifyPropertyChanged);
		this.hasDifferentPropertyNames(hasDifferentPropertyNames);
		this.hasRecurrences(hasRecurrences);
		this.__list = new $.ig.List$1($.ig.AppointmentDataObjectBase.prototype.$type, 2, itemCount);
	},
	_implementsINotifyPropertyChanged: false,
	/*<BeginProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataGenerator::ImplementsINotifyPropertyChanged()" />*/
	implementsINotifyPropertyChanged: function (value) {
		if (arguments.length === 1) {
			this._implementsINotifyPropertyChanged = value;
			return value;
		} else {
			return this._implementsINotifyPropertyChanged;
		}
	}
	/*<EndProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataGenerator::ImplementsINotifyPropertyChanged()" />*/
	,
	_hasDifferentPropertyNames: false,
	/*<BeginProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataGenerator::HasDifferentPropertyNames()" />*/
	hasDifferentPropertyNames: function (value) {
		if (arguments.length === 1) {
			this._hasDifferentPropertyNames = value;
			return value;
		} else {
			return this._hasDifferentPropertyNames;
		}
	}
	/*<EndProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataGenerator::HasDifferentPropertyNames()" />*/
	,
	_hasRecurrences: false,
	/*<BeginProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataGenerator::HasRecurrences()" />*/
	hasRecurrences: function (value) {
		if (arguments.length === 1) {
			this._hasRecurrences = value;
			return value;
		} else {
			return this._hasRecurrences;
		}
	}
	/*<EndProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataGenerator::HasRecurrences()" />*/
	,
	/*<BeginProperty Name=" Scheduler_DataGenerators.AppointmentDataGenerator::Durations()" />*/
	durations: function () {
		return [ $.ig.util.timeSpanFromMinutes(10), $.ig.util.timeSpanFromMinutes(15), $.ig.util.timeSpanFromMinutes(20), $.ig.util.timeSpanFromMinutes(30), $.ig.util.timeSpanFromMinutes(45), $.ig.util.timeSpanFromMinutes(60), $.ig.util.timeSpanFromHours(12), $.ig.util.timeSpanFromHours(24), $.ig.util.timeSpanFromHours(36), $.ig.util.timeSpanFromHours(24), $.ig.util.timeSpanFromHours(48), $.ig.util.timeSpanFromMinutes(75), $.ig.util.timeSpanFromMinutes(90), $.ig.util.timeSpanFromMinutes(120), $.ig.util.timeSpanFromMinutes(30), $.ig.util.timeSpanFromMinutes(30), $.ig.util.timeSpanFromMinutes(15), $.ig.util.timeSpanFromMinutes(15), $.ig.util.timeSpanFromHours(8), $.ig.util.timeSpanFromMinutes(15), $.ig.util.timeSpanFromMinutes(60), $.ig.util.timeSpanFromMinutes(60), $.ig.util.timeSpanFromHours(24), $.ig.util.timeSpanFromMinutes(60), $.ig.util.timeSpanFromMinutes(30), $.ig.util.timeSpanFromHours(36), $.ig.util.timeSpanFromMinutes(30), $.ig.util.timeSpanFromHours(48) ];
	}
	/*<EndProperty Name=" Scheduler_DataGenerators.AppointmentDataGenerator::Durations()" />*/
	,
	/*<BeginProperty Name=" Scheduler_DataGenerators.AppointmentDataGenerator::StartTimes()" />*/
	startTimes: function () {
		return [ $.ig.util.timeSpanFromHours(8), $.ig.util.timeSpanFromHours(8.25), $.ig.util.timeSpanFromHours(8.5), $.ig.util.timeSpanFromHours(8.75), $.ig.util.timeSpanFromHours(9), $.ig.util.timeSpanFromHours(9.25), $.ig.util.timeSpanFromHours(9.5), $.ig.util.timeSpanFromHours(9.75), $.ig.util.timeSpanFromHours(10), $.ig.util.timeSpanFromHours(10.25), $.ig.util.timeSpanFromHours(10.5), $.ig.util.timeSpanFromHours(10.75), $.ig.util.timeSpanFromHours(11), $.ig.util.timeSpanFromHours(11.25), $.ig.util.timeSpanFromHours(11.5), $.ig.util.timeSpanFromHours(11.75), $.ig.util.timeSpanFromHours(12), $.ig.util.timeSpanFromHours(12.25), $.ig.util.timeSpanFromHours(12.5), $.ig.util.timeSpanFromHours(12.75), $.ig.util.timeSpanFromHours(13), $.ig.util.timeSpanFromHours(13.25), $.ig.util.timeSpanFromHours(13.5), $.ig.util.timeSpanFromHours(13.75), $.ig.util.timeSpanFromHours(14), $.ig.util.timeSpanFromHours(14.25), $.ig.util.timeSpanFromHours(14.5), $.ig.util.timeSpanFromHours(14.75), $.ig.util.timeSpanFromHours(15), $.ig.util.timeSpanFromHours(15.25), $.ig.util.timeSpanFromHours(15.5), $.ig.util.timeSpanFromHours(15.75), $.ig.util.timeSpanFromHours(16), $.ig.util.timeSpanFromHours(16.25), $.ig.util.timeSpanFromHours(16.5), $.ig.util.timeSpanFromHours(16.75) ];
	}
	/*<EndProperty Name=" Scheduler_DataGenerators.AppointmentDataGenerator::StartTimes()" />*/
	,
	/*<BeginProperty Name=" Scheduler_DataGenerators.AppointmentDataGenerator::Recurrences()" />*/
	recurrences: function () {
		return [ "FREQ=DAILY;INTERVAL=1;WKST=MO;BYDAY=MO,TU,WE,TH,FR", "FREQ=WEEKLY;INTERVAL=1;WKST=MO;BYDAY=MO,WE,FR", "FREQ=MONTHLY;INTERVAL=1;WKST=MO;BYMONTHDAY=1", "FREQ=DAILY;INTERVAL=1;WKST=MO", "FREQ=DAILY;INTERVAL=2;WKST=MO", "FREQ=DAILY;INTERVAL=1;WKST=MO", "FREQ=WEEKLY;INTERVAL=1;WKST=MO;BYDAY=MO,WE,FR", "FREQ=DAILY;INTERVAL=1;WKST=MO", "FREQ=DAILY;INTERVAL=2;WKST=MO", "FREQ=DAILY;INTERVAL=1;WKST=MO", "FREQ=WEEKLY;INTERVAL=1;WKST=MO;BYDAY=MO,WE,FR", "FREQ=DAILY;INTERVAL=2;WKST=MO", "FREQ=DAILY;INTERVAL=1;WKST=MO", "FREQ=DAILY;INTERVAL=2;WKST=MO", "FREQ=WEEKLY;INTERVAL=1;WKST=MO;BYDAY=MO,WE,FR", "FREQ=DAILY;INTERVAL=1;WKST=MO" ];
	}
	/*<EndProperty Name=" Scheduler_DataGenerators.AppointmentDataGenerator::Recurrences()" />*/
	,
	/*<BeginMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataGenerator::GenerateList()" />*/
	generateList: function (resourceIds) {
		this.__list.clear();
		resourceIds = new Array(this.__resourceCount);
		for (var i = 0; i < resourceIds.length; i++) {
			resourceIds[i] = $.ig.Guid.prototype.newGuid().toString();
		}
		var randomizeResource = new $.ig.Random(0);
		var recurrenceCount = $.ig.intDivide(this.__itemCount, 10);
		var nextRecurrence = recurrenceCount;
		if (this.hasRecurrences() == false) {
			nextRecurrence = -1;
			recurrenceCount = 0;
		}
		for (var i1 = 0; i1 < this.__itemCount; i1++) {
			var start = $.ig.AppointmentDataGenerator.prototype.randomizeDate(this.__minDate, this.__maxDate);
			var time = $.ig.AppointmentDataGenerator.prototype.randomizeStartTime();
			var duration = $.ig.AppointmentDataGenerator.prototype.randomizeDuration();
			start = $.ig.Date.prototype.addHours(start, $.ig.util.timeSpanTotalHours(time));
			var end = $.ig.Date.prototype.addHours(start, $.ig.util.timeSpanTotalHours(duration));
			var subject = $.ig.AppointmentDataGenerator.prototype.randomizeString(10);
			var description = $.ig.AppointmentDataGenerator.prototype.randomizeString(100);
			var id = $.ig.util.stringFormat("ID_{0}", i1);
			var recurrence = null;
			if (i1 == nextRecurrence) {
				nextRecurrence += recurrenceCount;
				recurrence = $.ig.AppointmentDataGenerator.prototype.randomizeRecurrence();
			}
			var resourceIdIndex = resourceIds.length > 0 ? randomizeResource.next1(resourceIds.length) : -1;
			var resourceId = resourceIdIndex >= 0 ? resourceIds[resourceIdIndex] : null;
			if (String.isNullOrEmpty(recurrence) == false) {
				subject += " (recurrence)";
			}
			var item = $.ig.AppointmentDataObjectFactory.prototype.create(id, resourceId, start, end, subject, this.implementsINotifyPropertyChanged(), this.hasDifferentPropertyNames());
			item.description(description);
			if (String.isNullOrEmpty(recurrence) == false) {
				item.recurrence(recurrence);
			}
			this.__list.add(item);
		}
		return {
			p0: resourceIds
		};
	}
	/*<EndMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataGenerator::GenerateList()" />*/
	,
	/*<BeginMethod Name="System.Collections.Generic.IList Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IList()" />*/
	generate_IList: function () {
		var $self = this;
		var resourceIds = null;
		return (function () { var $ret = $self.generate_IList1(resourceIds); resourceIds = $ret.p0; return $ret.ret; }());
	}
	/*<EndMethod Name="System.Collections.Generic.IList Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IList()" />*/
	,
	/*<BeginMethod Name="System.Collections.Generic.IList Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IList()" />*/
	generate_IList1: function (resourceIds) {
		var $ret = this.generateList(resourceIds);
		resourceIds = $ret.p0;
		return {
			ret: this.__list,
			p0: resourceIds
		};
	}
	/*<EndMethod Name="System.Collections.Generic.IList Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IList()" />*/
	,
	/*<BeginMethod Name="System.Collections.Generic.IEnumerable Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IEnumerable()" />*/
	generate_IEnumerable: function () {
		var $self = this;
		var resourceIds = null;
		return (function () { var $ret = $self.generate_IEnumerable1(resourceIds); resourceIds = $ret.p0; return $ret.ret; }());
	}
	/*<EndMethod Name="System.Collections.Generic.IEnumerable Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IEnumerable()" />*/
	,
	/*<BeginMethod Name="System.Collections.Generic.IEnumerable Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IEnumerable()" />*/
	generate_IEnumerable1: function (resourceIds) {
		var $ret = this.generateList(resourceIds);
		resourceIds = $ret.p0;
		return {
			ret: this.__list.toArray(),
			p0: resourceIds
		};
	}
	/*<EndMethod Name="System.Collections.Generic.IEnumerable Scheduler_DataGenerators.AppointmentDataGenerator::Generate_IEnumerable()" />*/
	,
	/*<BeginMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataGenerator::GenerateAppointmentsAndResources(System.Collections.Generic.IList, System.Collections.Generic.IList)" />*/
	generateAppointmentsAndResources: function (appointments, resources) {
		var resourceIds = null;
		var $ret = this.generateList(resourceIds);
		resourceIds = $ret.p0;
		appointments = this.__list;
		resources = new $.ig.List$1($.ig.ResourceDataObject.prototype.$type, 2, this.__resourceCount);
		for (var i = 0; i < resourceIds.length; i++) {
			var resId = resourceIds[i];
			var resource = new $.ig.ResourceDataObject();
			resource.id(resId);
			resource.displayName($.ig.ResourceDataObject.prototype.generateName());
			resource.baseColor($.ig.ResourceDataObject.prototype.generateColor());
			resources.add(resource);
		}
		return {
			p0: appointments,
			p1: resources
		};
	}
	/*<EndMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataGenerator::GenerateAppointmentsAndResources(System.Collections.Generic.IList, System.Collections.Generic.IList)" />*/
	,
	/*<BeginMethod Name="System.DateTime Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeDate(System.DateTime, System.DateTime)" />*/
	randomizeDate: function (min, max) {
		var span = max - min;
		var minuteSpan = $.ig.truncate($.ig.util.timeSpanTotalMinutes(span));
		if ($.ig.AppointmentDataGenerator.prototype.__randomDate == null) {
			$.ig.AppointmentDataGenerator.prototype.__randomDate = new $.ig.Random(0);
		}
		var offset = $.ig.AppointmentDataGenerator.prototype.__randomDate.next1(minuteSpan);
		var date = $.ig.Date.prototype.addMinutes(min, offset);
		return $.ig.Date.prototype.getDate(date);
	}
	/*<EndMethod Name="System.DateTime Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeDate(System.DateTime, System.DateTime)" />*/
	,
	/*<BeginMethod Name="System.TimeSpan Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeStartTime()" />*/
	randomizeStartTime: function () {
		var spans = $.ig.AppointmentDataGenerator.prototype.startTimes();
		if ($.ig.AppointmentDataGenerator.prototype.__randomTime == null) {
			$.ig.AppointmentDataGenerator.prototype.__randomTime = new $.ig.Random(0);
		}
		var index = $.ig.AppointmentDataGenerator.prototype.__randomTime.next1(spans.length);
		index = Math.min(index, spans.length - 1);
		return spans[index];
	}
	/*<EndMethod Name="System.TimeSpan Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeStartTime()" />*/
	,
	/*<BeginMethod Name="System.String Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeRecurrence()" />*/
	randomizeRecurrence: function () {
		var recurrences = $.ig.AppointmentDataGenerator.prototype.recurrences();
		if ($.ig.AppointmentDataGenerator.prototype.__randomRecurrence == null) {
			$.ig.AppointmentDataGenerator.prototype.__randomRecurrence = new $.ig.Random(0);
		}
		var index = $.ig.AppointmentDataGenerator.prototype.__randomRecurrence.next1(recurrences.length);
		index = Math.min(index, recurrences.length - 1);
		return recurrences[index];
	}
	/*<EndMethod Name="System.String Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeRecurrence()" />*/
	,
	/*<BeginMethod Name="System.TimeSpan Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeDuration()" />*/
	randomizeDuration: function () {
		var spans = $.ig.AppointmentDataGenerator.prototype.durations();
		if ($.ig.AppointmentDataGenerator.prototype.__randomTime == null) {
			$.ig.AppointmentDataGenerator.prototype.__randomTime = new $.ig.Random(0);
		}
		var index = $.ig.AppointmentDataGenerator.prototype.__randomTime.next1(spans.length);
		index = Math.min(index, spans.length - 1);
		return spans[index];
	}
	/*<EndMethod Name="System.TimeSpan Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeDuration()" />*/
	,
	/*<BeginMethod Name="System.String Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeString(System.Int32)" />*/
	randomizeString: function (length) {
		var min = 97;
		var max = 122;
		if ($.ig.AppointmentDataGenerator.prototype.__randomString == null) {
			$.ig.AppointmentDataGenerator.prototype.__randomString = new $.ig.Random(0);
		}
		var chars = new Array(length);
		for (var i = 0; i < length; i++) {
			var a = $.ig.AppointmentDataGenerator.prototype.__randomString.next1(max - min) + min;
			chars[i] = String.fromCharCode(a);
		}
		return $.ig.util.createString1(chars);
	}
	/*<EndMethod Name="System.String Scheduler_DataGenerators.AppointmentDataGenerator::RandomizeString(System.Int32)" />*/
	,
	$type: new $.ig.Type('AppointmentDataGenerator', $.ig.Object.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataGenerator" />*/

/*<BeginType Name="Scheduler_DataGenerators.ResourceDataGenerator" />*/

$.ig.util.defType('ResourceDataGenerator', 'Object', {
	__itemCount: 0,
	__list: null,
	init: function (itemCount) {
		this.__list = null;
		$.ig.Object.prototype.init.call(this);
		this.__itemCount = itemCount;
	},
	/*<BeginMethod Name="System.Collections.Generic.IEnumerable Scheduler_DataGenerators.ResourceDataGenerator::Generate_IEnumerable()" />*/
	generate_IEnumerable: function () {
		this.generate_IList();
		return this.__list.toArray();
	}
	/*<EndMethod Name="System.Collections.Generic.IEnumerable Scheduler_DataGenerators.ResourceDataGenerator::Generate_IEnumerable()" />*/
	,
	/*<BeginMethod Name="System.Collections.Generic.IList Scheduler_DataGenerators.ResourceDataGenerator::Generate_IList()" />*/
	generate_IList: function () {
		this.__list = new $.ig.List$1($.ig.ResourceDataObject.prototype.$type, 2, this.__itemCount);
		for (var i = 0; i < this.__itemCount; i++) {
			var resource = (function () {
				var $ret = new $.ig.ResourceDataObject();
				$ret.id($.ig.Guid.prototype.newGuid().toString());
				$ret.displayName($.ig.ResourceDataObject.prototype.generateName());
				$ret.baseColor($.ig.ResourceDataObject.prototype.generateColor());
				return $ret;
			}());
			this.__list.add(resource);
		}
		return this.__list;
	}
	/*<EndMethod Name="System.Collections.Generic.IList Scheduler_DataGenerators.ResourceDataGenerator::Generate_IList()" />*/
	,
	$type: new $.ig.Type('ResourceDataGenerator', $.ig.Object.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.ResourceDataGenerator" />*/

/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataObjectBase" />*/

$.ig.util.defType('AppointmentDataObjectBase', 'Object', {
	__id: null,
	__resourceId: null,
	__location: null,
	__description: null,
	__recurrence: null,
	__recurrenceId: null,
	__originalStart: new Date(),
	__isRemoved: false,
	__start: new Date(),
	__end: new Date(),
	__subject: null,
	init: function () {
		this.__id = null;
		this.__resourceId = null;
		this.__location = null;
		this.__description = null;
		this.__recurrence = null;
		this.__recurrenceId = null;
		this.__isRemoved = false;
		this.__subject = null;
		$.ig.Object.prototype.init.call(this);
	},
	/*<BeginMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataObjectBase::Initialize(System.String, System.String, System.DateTime, System.DateTime, System.String)" />*/
	initialize: function (id, resourceId, start, end, subject) {
		this.__id = id;
		this.__resourceId = resourceId;
		this.__start = start;
		this.__end = end;
		this.__subject = subject;
	}
	/*<EndMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataObjectBase::Initialize(System.String, System.String, System.DateTime, System.DateTime, System.String)" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Id()" />*/
	id: function (value) {
		if (arguments.length === 1) {
			if (value != this.__id) {
				this.__id = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__id;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Id()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::ResourceId()" />*/
	resourceId: function (value) {
		if (arguments.length === 1) {
			if (value != this.__resourceId) {
				this.__resourceId = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__resourceId;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::ResourceId()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Location()" />*/
	location: function (value) {
		if (arguments.length === 1) {
			if (value != this.__location) {
				this.__location = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__location;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Location()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Description()" />*/
	description: function (value) {
		if (arguments.length === 1) {
			if (value != this.__description) {
				this.__description = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__description;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Description()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Recurrence()" />*/
	recurrence: function (value) {
		if (arguments.length === 1) {
			if (value != this.__recurrence) {
				this.__recurrence = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__recurrence;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::Recurrence()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::RecurrenceId()" />*/
	recurrenceId: function (value) {
		if (arguments.length === 1) {
			if (value != this.__recurrenceId) {
				this.__recurrenceId = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__recurrenceId;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::RecurrenceId()" />*/
	,
	/*<BeginProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObjectBase::OriginalStart()" />*/
	originalStart: function (value) {
		if (arguments.length === 1) {
			if (+value != +(this.__originalStart)) {
				this.__originalStart = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__originalStart;
		}
	}
	/*<EndProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObjectBase::OriginalStart()" />*/
	,
	/*<BeginProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataObjectBase::IsRemoved()" />*/
	isRemoved: function (value) {
		if (arguments.length === 1) {
			if (value != this.__isRemoved) {
				this.__isRemoved = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__isRemoved;
		}
	}
	/*<EndProperty Name="System.Boolean Scheduler_DataGenerators.AppointmentDataObjectBase::IsRemoved()" />*/
	,
	propertyChanged: null,
	/*<BeginMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataObjectBase::OnNotifyPropertyChanged(System.String)" />*/
	onNotifyPropertyChanged: function (propertyName) {
		if (this.propertyChanged != null) {
			this.propertyChanged(this, new $.ig.PropertyChangedEventArgs(propertyName));
		}
		$.ig.Debug.prototype.writeLine($.ig.util.stringFormat("OnNotifyPropertyChanged: {0}", propertyName));
	}
	/*<EndMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataObjectBase::OnNotifyPropertyChanged(System.String)" />*/
	,
	/*<BeginMethod Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::ToString()" />*/
	toString: function () {
		var startDate = $.ig.Date.prototype.toStringFormat(this.__start, $.ig.AppointmentDataObjectBase.prototype._dateFormat, null);
		var startTime = $.ig.Date.prototype.toStringFormat(this.__start, $.ig.AppointmentDataObjectBase.prototype._timeFormat, null);
		var endDate = $.ig.Date.prototype.toStringFormat(this.__end, $.ig.AppointmentDataObjectBase.prototype._dateFormat, null);
		var endTime = $.ig.Date.prototype.toStringFormat(this.__end, $.ig.AppointmentDataObjectBase.prototype._timeFormat, null);
		return $.ig.util.stringFormat1("ID='{0}' - '{1}' - ({2} {3} - {4} {5})", [ this.__id, this.__subject, startDate, startTime, endDate, endTime ]);
	}
	/*<EndMethod Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::ToString()" />*/
	,
	/*<BeginMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataObjectBase::GetAppointmentTimes(System.DateTime, System.DateTime)" />*/
	getAppointmentTimes: function (start, end) {
		start = this.__start;
		end = this.__end;
		return {
			p0: start,
			p1: end
		};
	}
	/*<EndMethod Name="System.Void Scheduler_DataGenerators.AppointmentDataObjectBase::GetAppointmentTimes(System.DateTime, System.DateTime)" />*/
	,
	/*<BeginMethod Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::GetSubject()" />*/
	getSubject: function () {
		return this.__subject;
	}
	/*<EndMethod Name="System.String Scheduler_DataGenerators.AppointmentDataObjectBase::GetSubject()" />*/
	,
	$type: new $.ig.Type('AppointmentDataObjectBase', $.ig.Object.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataObjectBase" />*/

/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataObject" />*/

$.ig.util.defType('AppointmentDataObject', 'AppointmentDataObjectBase', {
	init: function () {
		$.ig.AppointmentDataObjectBase.prototype.init.call(this);
	},
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObject::Subject()" />*/
	subject: function (value) {
		if (arguments.length === 1) {
			if (value != this.__subject) {
				this.__subject = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__subject;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObject::Subject()" />*/
	,
	/*<BeginProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObject::Start()" />*/
	start: function (value) {
		if (arguments.length === 1) {
			if (+value != +(this.__start)) {
				this.__start = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__start;
		}
	}
	/*<EndProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObject::Start()" />*/
	,
	/*<BeginProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObject::End()" />*/
	end: function (value) {
		if (arguments.length === 1) {
			if (+value != +(this.__end)) {
				this.__end = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__end;
		}
	}
	/*<EndProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObject::End()" />*/
	,
	$type: new $.ig.Type('AppointmentDataObject', $.ig.AppointmentDataObjectBase.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataObject" />*/

/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataObjectWithNotify" />*/

$.ig.util.defType('AppointmentDataObjectWithNotify', 'AppointmentDataObject', {
	init: function () {
		$.ig.AppointmentDataObject.prototype.init.call(this);
	},
	$type: new $.ig.Type('AppointmentDataObjectWithNotify', $.ig.AppointmentDataObject.prototype.$type, [$.ig.INotifyPropertyChanged.prototype.$type])
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataObjectWithNotify" />*/

/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataObjectNoParameterlessCtor" />*/

$.ig.util.defType('AppointmentDataObjectNoParameterlessCtor', 'AppointmentDataObject', {
	init: function (start, end) {
		$.ig.AppointmentDataObject.prototype.init.call(this);
		this.__start = start;
		this.__end = end;
	},
	$type: new $.ig.Type('AppointmentDataObjectNoParameterlessCtor', $.ig.AppointmentDataObject.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataObjectNoParameterlessCtor" />*/

/*<BeginType Name="Scheduler_DataGenerators.StringBasedAppointmentDataObject" />*/

$.ig.util.defType('StringBasedAppointmentDataObject', 'AppointmentDataObjectBase', {
	init: function (id, resourceId, start, end, subject) {
		$.ig.AppointmentDataObjectBase.prototype.init.call(this);
		this.initialize(id, resourceId, start, end, subject);
	},
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.StringBasedAppointmentDataObject::Subject()" />*/
	subject: function (value) {
		if (arguments.length === 1) {
			if (value != this.__subject) {
				this.__subject = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__subject;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.StringBasedAppointmentDataObject::Subject()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.StringBasedAppointmentDataObject::Start()" />*/
	start: function (value) {
		if (arguments.length === 1) {
			if (value != this.start()) {
				this.__start = $.ig.Date.prototype.parse(value, null);
				this.onNotifyPropertyChanged("Start");
			}
			return value;
		} else {
			return $.ig.Date.prototype.toStringFormat(this.__start, "MM/dd/yyyy", null);
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.StringBasedAppointmentDataObject::Start()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.StringBasedAppointmentDataObject::End()" />*/
	end: function (value) {
		if (arguments.length === 1) {
			if (value != this.end()) {
				this.__end = $.ig.Date.prototype.parse(value, null);
				this.onNotifyPropertyChanged("End");
			}
			return value;
		} else {
			return $.ig.Date.prototype.toStringFormat(this.__end, "MM/dd/yyyy", null);
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.StringBasedAppointmentDataObject::End()" />*/
	,
	$type: new $.ig.Type('StringBasedAppointmentDataObject', $.ig.AppointmentDataObjectBase.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.StringBasedAppointmentDataObject" />*/

/*<BeginType Name="Scheduler_DataGenerators.IntegerBasedAppointmentDataObject" />*/

$.ig.util.defType('IntegerBasedAppointmentDataObject', 'AppointmentDataObjectBase', {
	init: function (id, resourceId, start, end, subject) {
		$.ig.AppointmentDataObjectBase.prototype.init.call(this);
		this.initialize(id, resourceId, start, end, subject);
	},
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.IntegerBasedAppointmentDataObject::Subject()" />*/
	subject: function (value) {
		if (arguments.length === 1) {
			if (value != this.__subject) {
				this.__subject = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__subject;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.IntegerBasedAppointmentDataObject::Subject()" />*/
	,
	/*<BeginProperty Name="System.Int64 Scheduler_DataGenerators.IntegerBasedAppointmentDataObject::Start()" />*/
	start: function (value) {
		if (arguments.length === 1) {
			if (value != this.start()) {
				this.__start = $.ig.Date.prototype.fromTicks(value);
				this.onNotifyPropertyChanged("Start");
			}
			return value;
		} else {
			return this.__start.getTime();
		}
	}
	/*<EndProperty Name="System.Int64 Scheduler_DataGenerators.IntegerBasedAppointmentDataObject::Start()" />*/
	,
	/*<BeginProperty Name="System.Int64 Scheduler_DataGenerators.IntegerBasedAppointmentDataObject::End()" />*/
	end: function (value) {
		if (arguments.length === 1) {
			if (value != this.end()) {
				this.__end = $.ig.Date.prototype.fromTicks(value);
				this.onNotifyPropertyChanged("End");
			}
			return value;
		} else {
			return this.__end.getTime();
		}
	}
	/*<EndProperty Name="System.Int64 Scheduler_DataGenerators.IntegerBasedAppointmentDataObject::End()" />*/
	,
	$type: new $.ig.Type('IntegerBasedAppointmentDataObject', $.ig.AppointmentDataObjectBase.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.IntegerBasedAppointmentDataObject" />*/

/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames" />*/

$.ig.util.defType('AppointmentDataObjectDifferentPropNames', 'AppointmentDataObjectBase', {
	init: function () {
		$.ig.AppointmentDataObjectBase.prototype.init.call(this);
	},
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames::SubjectX()" />*/
	subjectX: function (value) {
		if (arguments.length === 1) {
			if (value != this.__subject) {
				this.__subject = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__subject;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames::SubjectX()" />*/
	,
	/*<BeginProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames::StartX()" />*/
	startX: function (value) {
		if (arguments.length === 1) {
			if (+value != +(this.__start)) {
				this.__start = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__start;
		}
	}
	/*<EndProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames::StartX()" />*/
	,
	/*<BeginProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames::EndX()" />*/
	endX: function (value) {
		if (arguments.length === 1) {
			if (+value != +(this.__end)) {
				this.__end = value;
				this.onNotifyPropertyChanged();
			}
			return value;
		} else {
			return this.__end;
		}
	}
	/*<EndProperty Name="System.DateTime Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames::EndX()" />*/
	,
	$type: new $.ig.Type('AppointmentDataObjectDifferentPropNames', $.ig.AppointmentDataObjectBase.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames" />*/

/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNamesWithNotify" />*/

$.ig.util.defType('AppointmentDataObjectDifferentPropNamesWithNotify', 'AppointmentDataObjectDifferentPropNames', {
	init: function () {
		$.ig.AppointmentDataObjectDifferentPropNames.prototype.init.call(this);
	},
	$type: new $.ig.Type('AppointmentDataObjectDifferentPropNamesWithNotify', $.ig.AppointmentDataObjectDifferentPropNames.prototype.$type, [$.ig.INotifyPropertyChanged.prototype.$type])
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNamesWithNotify" />*/

/*<BeginType Name="Scheduler_DataGenerators.AppointmentDataObjectFactory" />*/

$.ig.util.defType('AppointmentDataObjectFactory', 'Object', {
	init: function () {
		$.ig.Object.prototype.init.call(this);
	},
	/*<BeginMethod Name="Scheduler_DataGenerators.AppointmentDataObjectBase Scheduler_DataGenerators.AppointmentDataObjectFactory::Create(System.String, System.String, System.DateTime, System.DateTime, System.String, System.Boolean, System.Boolean)" />*/
	create: function (id, resourceId, start, end, subject, implementsINotifyPropertyChanged, hasDifferentPropertyNames) {
		var obj = null;
		if (implementsINotifyPropertyChanged) {
			if (hasDifferentPropertyNames) {
				obj = new $.ig.AppointmentDataObjectDifferentPropNamesWithNotify();
			} else {
				obj = new $.ig.AppointmentDataObjectWithNotify();
			}
		} else {
			if (hasDifferentPropertyNames) {
				obj = new $.ig.AppointmentDataObjectDifferentPropNames();
			} else {
				obj = new $.ig.AppointmentDataObject();
			}
		}
		obj.initialize(id, resourceId, start, end, subject);
		return obj;
	}
	/*<EndMethod Name="Scheduler_DataGenerators.AppointmentDataObjectBase Scheduler_DataGenerators.AppointmentDataObjectFactory::Create(System.String, System.String, System.DateTime, System.DateTime, System.String, System.Boolean, System.Boolean)" />*/
	,
	$type: new $.ig.Type('AppointmentDataObjectFactory', $.ig.Object.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.AppointmentDataObjectFactory" />*/

/*<BeginType Name="Scheduler_DataGenerators.ResourceDataObject" />*/

$.ig.util.defType('ResourceDataObject', 'Object', {
	init: function () {
		$.ig.Object.prototype.init.call(this);
	},
	__id: null,
	__displayName: null,
	__baseColor: null,
	__daysOfWeekSettings: null,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::Id()" />*/
	id: function (value) {
		if (arguments.length === 1) {
			if (value != this.__id) {
				this.__id = value;
				this.onPropertyChanged("Id");
			}
			return value;
		} else {
			return this.__id;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::Id()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::DisplayName()" />*/
	displayName: function (value) {
		if (arguments.length === 1) {
			if (value != this.__displayName) {
				this.__displayName = value;
				this.onPropertyChanged("DisplayName");
			}
			return value;
		} else {
			return this.__displayName;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::DisplayName()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::BaseColor()" />*/
	baseColor: function (value) {
		if (arguments.length === 1) {
			if (value != this.__baseColor) {
				this.__baseColor = value;
				this.onPropertyChanged("BaseColor");
			}
			return value;
		} else {
			return this.__baseColor;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::BaseColor()" />*/
	,
	/*<BeginProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::DaysOfWeekSettings()" />*/
	daysOfWeekSettings: function (value) {
		if (arguments.length === 1) {
			if (value != this.__daysOfWeekSettings) {
				this.__daysOfWeekSettings = value;
				this.onPropertyChanged("DaysOfWeekSettings");
			}
			return value;
		} else {
			return this.__daysOfWeekSettings;
		}
	}
	/*<EndProperty Name="System.String Scheduler_DataGenerators.ResourceDataObject::DaysOfWeekSettings()" />*/
	,
	propertyChanged: null,
	/*<BeginMethod Name="System.Void Scheduler_DataGenerators.ResourceDataObject::OnPropertyChanged(System.String)" />*/
	onPropertyChanged: function (propertyName) {
		if (this.propertyChanged != null) {
			this.propertyChanged(this, new $.ig.PropertyChangedEventArgs(propertyName));
		}
	}
	/*<EndMethod Name="System.Void Scheduler_DataGenerators.ResourceDataObject::OnPropertyChanged(System.String)" />*/
	,
	/*<BeginMethod Name="System.String Scheduler_DataGenerators.ResourceDataObject::ToString()" />*/
	toString: function () {
		return $.ig.util.stringFormat("{0} ({1})", this.displayName(), this.id());
	}
	/*<EndMethod Name="System.String Scheduler_DataGenerators.ResourceDataObject::ToString()" />*/
	,
	/*<BeginMethod Name="System.String Scheduler_DataGenerators.ResourceDataObject::GenerateColor()" />*/
	generateColor: function () {
		var red = $.ig.ResourceDataObject.prototype.__random.next1(255);
		var green = $.ig.ResourceDataObject.prototype.__random.next1(255);
		var blue = $.ig.ResourceDataObject.prototype.__random.next1(255);
		var rs = red.toString(16);
		var gs = green.toString(16);
		var bs = blue.toString(16);
		if (rs.length == 1) {
			rs = "0" + rs;
		}
		if (gs.length == 1) {
			gs = "0" + gs;
		}
		if (bs.length == 1) {
			bs = "0" + bs;
		}
		return "#" + rs + gs + bs;
	}
	/*<EndMethod Name="System.String Scheduler_DataGenerators.ResourceDataObject::GenerateColor()" />*/
	,
	/*<BeginMethod Name="System.String Scheduler_DataGenerators.ResourceDataObject::GenerateName()" />*/
	generateName: function () {
		var names = $.ig.ResourceDataObject.prototype.names();
		var index = $.ig.ResourceDataObject.prototype.__random.next1(names.length);
		return names[index];
	}
	/*<EndMethod Name="System.String Scheduler_DataGenerators.ResourceDataObject::GenerateName()" />*/
	,
	/*<BeginProperty Name=" Scheduler_DataGenerators.ResourceDataObject::Names()" />*/
	names: function () {
		return [ "Werner Longnecker", "Miguel Mcelwee", "Andres Willson", "Kevin Healy", "Hung Mote", "Bryon Miah", "Percy Norsworthy", "Demarcus Dupont", "Salvatore Smith", "Ezra Lira", "Dylan Harless", "Monte Mcglothlen", "Cornell Pate", "Marcellus Bormann", "Waylon Elwell", "Riley Smelser", "Oliver Howells", "Heriberto Bones", "Laurence Trenholm", "Adan Teal", "Lance Giuliano", "Andy Beckmann", "Cleo Kendig", "Erasmo Mcduff", "Paris Hannaman", "Whitney Pigott", "Blair Dyches", "Daron Smiley", "Aron Holmes", "Dewayne Emmanuel", "Darron Backer", "Saul Henderson", "Earl Tjaden", "Daren Gillian", "German Walsh", "Murray Mauffray", "Josiah Slawson", "Edwardo Straub", "Jared Ahrens", "Elliott Erne", "Paul Longmire", "Dan Hotz", "Ferdinand Paniagua", "Leland Leiker", "Delmer Hessler", "Rex Kimes", "Jeromy Forcier", "Brady Depalma", "Johnnie Cass", "Ezequiel Graydon" ];
	}
	/*<EndProperty Name=" Scheduler_DataGenerators.ResourceDataObject::Names()" />*/
	,
	$type: new $.ig.Type('ResourceDataObject', $.ig.Object.prototype.$type, [$.ig.INotifyPropertyChanged.prototype.$type])
}, true);

/*<EndType Name="Scheduler_DataGenerators.ResourceDataObject" />*/

/*<BeginType Name="Scheduler_DataGenerators.DataSourceFactory" />*/

$.ig.util.defType('DataSourceFactory', 'Object', {
	init: function () {
		$.ig.Object.prototype.init.call(this);
	},
	/*<BeginMethod Name="Infragistics.Scheduler.Data.ScheduleDataSource Scheduler_DataGenerators.DataSourceFactory::Create()" />*/
	create: function () {
		var year = $.ig.Date.prototype.today().getFullYear();
		var min = $.ig.Date.prototype.fromValues(year, 1, 1, 0, 0, 0, 0);
		var max = $.ig.Date.prototype.fromValues(year + 1, 1, 1, 0, 0, 0, 0);
		return $.ig.DataSourceFactory.prototype.create1(min, max, 1000, 10, true);
	}
	/*<EndMethod Name="Infragistics.Scheduler.Data.ScheduleDataSource Scheduler_DataGenerators.DataSourceFactory::Create()" />*/
	,
	/*<BeginMethod Name="Infragistics.Scheduler.Data.ScheduleDataSource Scheduler_DataGenerators.DataSourceFactory::Create(System.DateTime, System.DateTime, System.Int32, System.Int32, System.Boolean)" />*/
	create1: function (minDate, maxDate, appointmentCount, resourceCount, hasRecurrences) {
		var appointmentList = null;
		var resourceList = null;
		var generator = new $.ig.AppointmentDataGenerator(1, minDate, maxDate, appointmentCount, resourceCount, true, false, hasRecurrences);
		var $ret = generator.generateAppointmentsAndResources(appointmentList, resourceList);
		appointmentList = $ret.p0;
		resourceList = $ret.p1;
		var resourceArray = new Array(resourceList.count());
		var appointmentArray = new Array(appointmentList.count());
		resourceList.copyTo(resourceArray, 0);
		appointmentList.copyTo(appointmentArray, 0);
		var ds = (function () {
			var $ret = new $.ig.scheduler.ScheduleListDataSource();
			$ret.appointmentItemsSource(appointmentArray);
			$ret.resourceItemsSource(resourceArray);
			return $ret;
		}());
		return ds;
	}
	/*<EndMethod Name="Infragistics.Scheduler.Data.ScheduleDataSource Scheduler_DataGenerators.DataSourceFactory::Create(System.DateTime, System.DateTime, System.Int32, System.Int32, System.Boolean)" />*/
	,
	/*<BeginMethod Name="Infragistics.Scheduler.Appointment Scheduler_DataGenerators.DataSourceFactory::ToAppointment(Scheduler_DataGenerators.AppointmentDataObjectBase)" />*/
	toAppointment: function (dataObject) {
		var start, end;
		var $ret = dataObject.getAppointmentTimes(start, end);
		start = $ret.p0;
		end = $ret.p1;
		return (function () {
			var $ret = new $.ig.scheduler.Appointment();
			$ret.id(dataObject.id());
			$ret.resourceId(dataObject.resourceId());
			$ret.start(start);
			$ret.end(end);
			$ret.subject(dataObject.getSubject());
			$ret.location(dataObject.location());
			$ret.recurrence(dataObject.recurrence());
			return $ret;
		}());
	}
	/*<EndMethod Name="Infragistics.Scheduler.Appointment Scheduler_DataGenerators.DataSourceFactory::ToAppointment(Scheduler_DataGenerators.AppointmentDataObjectBase)" />*/
	,
	$type: new $.ig.Type('DataSourceFactory', $.ig.Object.prototype.$type)
}, true);

/*<EndType Name="Scheduler_DataGenerators.DataSourceFactory" />*/

/*<BeginStatics Name="Scheduler_DataGenerators.AppointmentDataGenerator" />*/

$.ig.AppointmentDataGenerator.prototype.__randomDate = null;
$.ig.AppointmentDataGenerator.prototype.__randomTime = null;
$.ig.AppointmentDataGenerator.prototype.__randomRecurrence = null;
$.ig.AppointmentDataGenerator.prototype.__randomString = null;
/*<EndStatics Name="Scheduler_DataGenerators.AppointmentDataGenerator" />*/

/*<BeginStatics Name="Scheduler_DataGenerators.AppointmentDataObjectBase" />*/

$.ig.AppointmentDataObjectBase.prototype._dateFormat = "MM/dd/yy";
$.ig.AppointmentDataObjectBase.prototype._timeFormat = "hh:mm tt";
/*<EndStatics Name="Scheduler_DataGenerators.AppointmentDataObjectBase" />*/

/*<BeginStatics Name="Scheduler_DataGenerators.AppointmentDataObject" />*/

$.ig.AppointmentDataObject.prototype.subjectPropertyName = "Subject";
$.ig.AppointmentDataObject.prototype.startPropertyName = "Start";
$.ig.AppointmentDataObject.prototype.endPropertyName = "End";
/*<EndStatics Name="Scheduler_DataGenerators.AppointmentDataObject" />*/

/*<BeginStatics Name="Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames" />*/

$.ig.AppointmentDataObjectDifferentPropNames.prototype.subjectPropertyName = "SubjectX";
$.ig.AppointmentDataObjectDifferentPropNames.prototype.startPropertyName = "StartX";
$.ig.AppointmentDataObjectDifferentPropNames.prototype.endPropertyName = "EndX";
/*<EndStatics Name="Scheduler_DataGenerators.AppointmentDataObjectDifferentPropNames" />*/

/*<BeginStatics Name="Scheduler_DataGenerators.ResourceDataObject" />*/

$.ig.ResourceDataObject.prototype.__random = new $.ig.Random(0);
/*<EndStatics Name="Scheduler_DataGenerators.ResourceDataObject" />*/


/*<BeginFooter/>*/
}));// REMOVE_FROM_COMBINED_FILES
/*<EndFooter/>*/

