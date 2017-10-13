#region using
using System;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Reflection;

using Microsoft.AspNetCore.Mvc.Rendering;
using Newtonsoft.Json;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using Infragistics.Web.Mvc.Framework;

using Constants = Infragistics.Web.Mvc.TagHelpers.Combo.Constants.ComboTagHelper;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the Combo.
    /// </summary>
    public class ComboModel : LocalizationBaseModel
    {
        #region Constants
        private const string INDEX_KEY = "indexKey";
        private const string SIZE_KEY = "sizeKey";
        /// <summary>
        /// Replacement flag for number of records in current view of combo on client. That flag can be used in FooterTemplate.
        /// </summary>
        public const string RECORDS_VIEW = "{0}";
        /// <summary>
        /// Replacement flag for number of records available on client in dataSource. That flag can be used in FooterTemplate.
        /// </summary>
        public const string RECORDS_DATA = "{1}";
        /// <summary>
        /// Replacement flag for number of (filtered) records available on server. That flag can be used in FooterTemplate.
        /// </summary>
        public const string RECORDS_SERVER = "{2}";
        /// <summary>
        /// Replacement flag for number of total records available on server. That flag can be used in FooterTemplate.
        /// </summary>
        public const string RECORDS_SERVER_TOTAL = "{3}";
        #endregion

        #region Members
        private object _dataSource;
        private LargeJsonResult _dataView;
        private IEnumerable _selectedValues;
        private IHtmlHelper _helper;
        private object _dataOut;
        private bool _remoteData = false;
        private bool _remote = false;
        internal int totalCount = -1;
        internal int totalCountAll = -1;
        internal int pageSize = -1;
        private bool _filterExpUrlKeyModified = false;
        #endregion

        #region Constructor
        /// <summary>
        /// Create ComboModel
        /// </summary>
        public ComboModel()
        {
            this.SetDefaults();
        }

        public ComboModel(IHtmlHelper htmlHelper)
            : base(htmlHelper)
        {
            this.SetDefaults();
        }

        /// <summary>
        /// Internal method setting default constructor values
        /// </summary>
        private void SetDefaults()
        {
            this.SetString("filterExprUrlKey", "filter");
            // K.D. June 10th, 2014 Bug #171369 CompactData option doesn't work for MVC web service
            // Z.K June 11th, 2015 Task #201128 In MVC loadOnDemand does not work correct
            this.SetBool("compactData", true);
        }
        #endregion

        #region Properties: IDictionary
        /// <summary>
        /// Sets custom attributes for main html element used by control
        /// </summary>
        /// <remarks>
        /// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value).</p>
        /// </remarks>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }
        #endregion

        #region Property: DataSource
        /// <summary>
        /// Gets sets a valid data source accepted by $.ig.DataSource, or an instance of an $.ig.DataSource itself.
        /// </summary>
        /// <remarks>
        /// <p class="body">If it is set to string and "dataSourceType" option is not set, then $.ig.JSONPDataSource is used.   
        /// </p>
        /// </remarks>
        [HtmlAttributeName("ig-data-source")]
        public object DataSource
        {
            get
            {
                return this._dataSource;
            }
            set
            {
                this._dataSource = value;
                this._dataView = null;
                if (value is string && !this._filterExpUrlKeyModified)
                    this.SetString("filterExprUrlKey", null);

            }
        }
        #endregion

        #region Property: SelectedValues
        /// <summary>
        /// Set gets indexes of selected items in list.
        /// </summary>
        public int[] SelectedIndexes
        {
            set
            {
                this._selectedValues = null;
                string str = "";
                int i = -1, len = (value == null) ? 0 : value.Length;
                while (++i < len)
                {
                    if (i > 0)
                        str += ",";
                    str += "{index:" + value[i] + "}";
                }
                this.SetJSLiteral("initialSelectedItems", (str.Length == 0) ? "null" : "[" + str + "]");
            }
        }
        /// <summary>
        /// Set gets selected items in list.
        /// </summary>
        /// <remarks>
        /// <p class="body">Note: If value is set, then SelectedIndexes is set to null.</p>
        /// </remarks>
        public IEnumerable SelectedValues
        {
            get
            {
                return this._selectedValues;
            }
            set
            {
                this.SetSelection(value);
            }
        }
        internal void SetInitialSelectedValues(IEnumerable value, IHtmlHelper helper)
        {
            if (TextEditorModel.StringFromClient(helper, this.InputName) == null)
                this.SetSelection(value);
        }
        private void SetSelection(IEnumerable value)
        {
            this._selectedValues = value;
            string str = "";
            int i = 0;
            if (value != null)
            {
                foreach (object item in value)
                {
                    if (item != null)
                    {
                        if (i++ > 0)
                            str += ",";
                        str += "{value:" + ToStr(item) + "}";
                    }
                }
            }
            this.SetJSLiteral("initialSelectedItems", (i == 0) ? "null" : "[" + str + "]");
        }
        #endregion

        #region Properties: string
        /// <summary>
        /// Gets sets width of combo. 
        /// </summary>
        /// <remarks>
        /// <p class="body">The numeric and string values (valid html units for size) are supported. It includes %, px, em and other units.</p>
        /// </remarks>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Gets sets height of combo.
        /// </summary>
        /// <remarks>
        /// <p class="body">The numeric and string values (valid html units for size) are supported. It includes %, px, em and other units.</p>
        /// </remarks>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Gets sets data source Type (such as "json", "xml", etc). Please refer to the documentation of $.ig.DataSource and its Type property.
        /// </summary>
        [HtmlAttributeName(Constants.DataSourceTypeAttributeName)]
        public string DataSourceType
        {
            get { return GetString("dataSourceType"); }
            set { SetString("dataSourceType", value); }
        }

        /// <summary>
        /// Gets sets url which is used for sending JSON on request for remote filtering (MVC for example). That option is required when load on demand is enabled and its Type is remote.
        /// </summary>
        [HtmlAttributeName("ig-data-source-url")]
        public string DataSourceUrl
        {
            get { return this.GetString("dataSourceUrl"); }
            set { this.SetString("dataSourceUrl", value); }
        }

        /// <summary>
        /// Sets property in the response specifying the total number of records on the server.
        /// </summary>
        /// <remarks>
        /// <p class="body">see $.ig.DataSource. property in the response specifying the total number of records on the server.</p>
        /// </remarks>
        public string ResponseTotalRecCountKey
        {
            get { return GetString("responseTotalRecCountKey"); }
            set { SetString("responseTotalRecCountKey", value); }
        }

        /// <summary>
        /// Sets the name of record which holds the list of data rows in response-JSON object and when CompactData is disabled.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is set to "Records". It means that rows of items should belong to the Records object.</p>
        /// <p class="body">For more information, consult documentation for javascript of $.ig.DataSource.</p>
        /// <p class="body">This is basically the property in the responses where data records are held, if the response is wrapped.</p>
        /// </remarks>
        public string ResponseDataKey
        {
            get { return GetString("responseDataKey"); }
            set { SetString("responseDataKey", value); }
        }

        /// <summary>
        /// Content Type of the response.
        /// </summary>
        /// <remarks>
        /// <p class="body">See http://api.jquery.com/jQuery.ajax/ => contentType.</p>
        /// </remarks>
        public string ResponseContentType
        {
            get { return GetString("responseContentType"); }
            set { SetString("responseContentType", value); }
        }

        /// <summary>
        /// Specifies the HTTP verb to be used to issue the request
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is set to 'GET'</p>
        /// </remarks>
        public string RequestType
        {
            get { return GetString("requestType"); }
            set { SetString("requestType", value); }
        }

        /// <summary>
        /// Gets sets name of column which contains the "value". 
        /// </summary>
        /// <remarks>
        /// <p class="body">If it is missing, then name of first column will be used.</p>
        /// </remarks>
        public string ValueKey
        {
            get { return GetString("valueKey"); }
            set { SetString("valueKey", value); }
        }

        /// <summary>
        /// Gets sets name of column which contains the displayed text.
        /// </summary>
        /// <remarks>
        /// <p class="body">If it is missing, then "valueKey" option will be used.</p>
        /// </remarks>
        public string TextKey
        {
            get { return GetString("textKey"); }
            set { SetString("textKey", value); }
        }

        /// <summary>
        /// Gets sets template used to render an item in list.
        /// </summary>
        /// <remarks>
        /// <p class="body">
        /// Notes:<br></br>
        /// 1. The jquery.tmpl.js of Microsoft is used and application should provide supported syntax for content.
        /// 2. Template is rendered inside of LI html element.
        /// So, application should consider restriction for layout: do not use "block" html elements and in case of absolutely positioned elements,
        /// they should not overlap with checkbox icons.
        /// </p>
        /// </remarks>
        public string ItemTemplate
        {
            get { return GetStringWithEscapeFilter("itemTemplate"); }
            set { SetStringWithEscapeFilter("itemTemplate", value); }
        }

        /// <summary>
        /// Gets sets template used to render header in drop-down list.
        /// </summary>
        /// <remarks>
        /// <p class="body">The template is rendered inside of DIV html element.</p>
        /// </remarks>
        public string HeaderTemplate
        {
            get { return GetStringWithEscapeFilter("headerTemplate"); }
            set { SetStringWithEscapeFilter("headerTemplate", value); }
        }

        /// <summary>
        /// Gets sets template used to render footer in drop-down list.
        /// </summary>
        /// <remarks>
        /// <p class="body">The template is rendered inside of DIV html element.</p>
        /// </remarks>
        public string FooterTemplate
        {
            get { return GetStringWithEscapeFilter("footerTemplate"); }
            set { SetStringWithEscapeFilter("footerTemplate", value); }
        }

        /// <summary>
        /// Gets sets name of the hidden INPUT element, which is used when submiting data. 
        /// Its value will be set to values of selected items valueKeys separated by "," character on any change in igCombo.
        /// </summary>
        public string InputName { get; set; }

        /// <summary>
        /// Gets sets text of list item for condition when "filteringType" option is enabled and no match was found. That is an override for the $.ig.Combo.locale.noMatchFoundText.
        /// </summary>
        public string NoMatchFoundText
        {
            get { return GetStringWithEscapeFilter("noMatchFoundText"); }
            set { SetStringWithEscapeFilter("noMatchFoundText", value); }
        }

        /// <summary>
        /// Gets sets value that is displayed when input field is empty.
        /// Default value is 'select...'.
        /// </summary>
        public string PlaceHolder
        {
            get { return GetString("placeHolder"); }
            set { SetString("placeHolder", value); }
        }

        /// <summary>
        /// Sets the ID of the Combo.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets the ID of the Combo.
        /// </summary>
        public bool UseExistingElement { get; set; }

        /// <summary>
        /// Gets or sets the format string that is used to format the text display values in the combo. 
        /// Valid options are:
        /// "auto" (default) - uses automatic formatting for Date and number objects.
        /// "none", "", or null - will disable formatting
        /// Custom values can be something like "currency", "percent", "dateLong", "time", "MMM-dd-yyyy H:mm tt", etc.
        /// Custom format strings should match the data Type in "textKey" column.
        /// </summary>
        public string Format
        {
            get { return GetString("format"); }
            set { SetString("format", value); }
        }

        /// <summary>
        /// Gets sets url key name that specifies how the remote filtering expressions will be encoded for remote requests, e.g. '&amp;amp;filter('col') = startsWith.' 
        /// Default is OData
        /// </summary>
        public string FilterExprUrlKey
        {
            get { return GetString("filterExprUrlKey"); }
            set { SetString("filterExprUrlKey", value); }
        }

        /// <summary>
        /// Gets sets title for html element which represend drop-down button. 
        /// That is an override for the $.ig.Combo.locale.dropDownButtonTitle.
        /// </summary>
        public string DropDownButtonTitle
        {
            get { return GetString("dropDownButtonTitle"); }
            set { SetString("dropDownButtonTitle", value); }
        }

        /// <summary>
        /// Gets sets title for html element which represend clear button. 
        /// That is an override for the $.ig.Combo.locale.clearButtonTitle.
        /// </summary>
        public string ClearButtonTitle
        {
            get { return GetString("clearButtonTitle"); }
            set { SetString("clearButtonTitle", value); }
        }
        #endregion

        #region Properties: bool

        /// <summary>
        /// Gets sets ability to append container of drop-down list to the body or to the parent of combo.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? DropDownAttachedToBody
        {
            get { return GetBool("dropDownAttachedToBody"); }
            set { SetBool("dropDownAttachedToBody", value); }
        }

        /// <summary>
        /// Gets sets ability to use virtual rendering for drop-down list.
        /// If that option is enabled, then only visible items are created and top edge of first visible item in list is aligned to the top edge of list.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? Virtualization
        {
            get { return GetBool("virtualization"); }
            set { SetBool("virtualization", value); }
        }

        /// <summary>
        /// Gets sets whether filtering and auto selection should be case sensitive.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? CaseSensitive
        {
            get { return GetBool("caseSensitive"); }
            set { SetBool("caseSensitive", value); }
        }

        /// <summary>
        /// Gets sets whether the first matching item should be auto selected when typing in input.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? AutoSelectFirstMatch
        {
            get { return GetBool("autoSelectFirstMatch"); }
            set { SetBool("autoSelectFirstMatch", value); }
        }

        /// <summary>
        /// Gets sets ability to close drop-down list when control loses focus.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? CloseDropDownOnBlur
        {
            get { return GetBool("closeDropDownOnBlur"); }
            set { SetBool("closeDropDownOnBlur", value); }
        }

        /// <summary>
        /// Gets sets ability to show drop down list when combo gets focus. This option has effect only if mode is 'editable'
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? DropDownOnFocus
        {
            get { return GetBool("dropDownOnFocus"); }
            set { SetBool("dropDownOnFocus", value); }
        }

        /// <summary>
        /// Gets sets ability to close drop down list when single item in the list is selected with mouse click or enter press. 
        /// The default value when multi selection is enabled will be false. 
        /// This option will not close the drop down when multiple selection is enabled and selection with ctrl or shift is performed.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? CloseDropDownOnSelect
        {
            get { return GetBool("closeDropDownOnSelect"); }
            set { SetBool("closeDropDownOnSelect", value); }
        }

        /// <summary>
        /// Gets sets ability to select items by space button press
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? SelectItemBySpaceKey
        {
            get { return GetBool("selectItemBySpaceKey"); }
            set { SetBool("selectItemBySpaceKey", value); }
        }


        /// <summary>
        /// Set option to pass to client only data with ValueKey and TextKey columns.
        /// </summary>
        /// <remarks>
        /// <p class="body">That property has effect only when DataSource is IQueryable</p>
        /// </remarks>
        [HtmlAttributeName("ig-compact-data")]
        public bool? CompactData
        {
            get
            {
                // K.D. June 10th, 2014 Bug #171369 CompactData option doesn't work for MVC web service
                return this.GetBool("compactData");
            }
            set
            {
                // K.D. June 10th, 2014 Bug #171369 CompactData option doesn't work for MVC web service
                this.SetBool("compactData", value);
                this._dataView = null;
            }
        }

        /// <summary>
        /// Gets sets ability to prevent form submitting on enter key press
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? PreventSubmitOnEnter
        {
            get { return GetBool("preventSubmitOnEnter"); }
            set { SetBool("preventSubmitOnEnter", value); }
        }

        /// <summary>
        /// Specifies whether the clear button should be rendered
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? EnableClearButton
        {
            get { return GetBool("enableClearButton"); }
            set { SetBool("enableClearButton", value); }
        }

        /// <summary>
        /// Sets enabled state of control.
        /// </summary
        public bool? Disabled
        {
            get { return GetBool("disabled"); }
            set { SetBool("disabled", value); }
        }

        /// <summary>
        /// Gets sets ability to autocomplete field from first matching item in list
        /// </summary>
        public bool? AutoComplete
        {
            get { return GetBool("autoComplete"); }
            set { SetBool("autoComplete", value); }
        }

        /// <summary>
        /// Gets or sets whether custom value is allowed in the combo.
        /// </summary>
        /// <value>
        /// Whether custom value is allowed.
        /// </value>
        public bool? AllowCustomValue
        {
            get { return GetBool("allowCustomValue"); }
            set { SetBool("allowCustomValue", value); }
        }
        #endregion

        #region Properties: int

        /// <summary>
        /// Gets sets width of drop down list in pixels
        /// </summary>
        public int? DropDownWidth
        {
            get { return GetInt("dropDownWidth"); }
            set { SetInt("dropDownWidth", value); }
        }

        /// <summary>
        /// Gets sets show drop-down list animation duration in milliseconds.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 100.</p>
        /// </remarks>
        public int? AnimationShowDuration
        {
            get { return GetInt("animationShowDuration"); }
            set { SetInt("animationShowDuration", value); }
        }

        /// <summary>
        /// Gets sets hide drop-down list animation duration in milliseconds.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 100.</p>
        /// </remarks>
        public int? AnimationHideDuration
        {
            get { return GetInt("animationHideDuration"); }
            set { SetInt("animationHideDuration", value); }
        }

        /// <summary>
        /// Gets sets how many items should be shown at once. 
        /// </summary>
        /// <remarks>
        /// <p class="body">Notes:<br />
        /// That options is used for virtualization in order to render initial list items.</p>
        /// </remarks>
        public int? VisibleItemsCount
        {
            get { return GetInt("visibleItemsCount"); }
            set { SetInt("visibleItemsCount", value); }
        }

        /// <summary>
        /// Specifies the delay duration before triggering next filtering operation. 
        /// Useful to boost performance by lowering the filtering operations count.
        /// </summary>
        public int? DelayFilteringOnKeyUp
        {
            get { return GetInt("delayFilteringOnKeyUp"); }
            set { SetInt("delayFilteringOnKeyUp", value); }
        }

        /// <summary>
        /// Gets sets tabIndex for field of combo.
        /// </summary>
        public int? TabIndex
        {
            get { return GetInt("tabIndex"); }
            set { SetInt("tabIndex", value); }
        }

        #endregion

        #region Properties: enum

        ///<summary>
        ///Response Type when a URL is set as the data source.
        ///</summary>
        /// <remarks>
        /// <p class="body">
        /// Notes:<br></br>
        /// json Type="string"
        /// xml Type="string"
        /// html Type="string"
        /// script Type="string"
        /// jsonp Type="string"
        /// text Type="string"
        /// </p>
        /// </remarks>
        [HtmlAttributeName("ig-response-data-type")]
        public ComboResponseDataType? ResponseDataType
        {
            get { return GetStringEnum<ComboResponseDataType>("responseDataType"); }
            set { SetStringEnum<ComboResponseDataType>("responseDataType", value); }
        }

        /// <summary>
        ///  Gets sets Type of filtering.
        /// </summary>
        /// <remarks>
        /// <p class="body">
        /// Notes:<br></br>
        /// If this option is set to "remote", then the "css.waitFiltering" is applied to combo and its drop-down list.
        /// remote Type="string" filtering is performed by server.
        /// local Type="string" filtering is performed by $.ig.DataSource.
        /// none Type="string" filtering is disabled.
        /// </p>
        /// </remarks>
        public ComboFilteringType? FilteringType
        {
            get { return GetStringEnum<ComboFilteringType>("filteringType"); }
            set { SetStringEnum<ComboFilteringType>("filteringType", value); }
        }

        /// <summary>
        /// Gets sets condition used for filtering.
        /// Type="contains|doesNotContain|startsWith|endsWith|greaterThan|lessThan|greaterThanOrEqualTo|lessThanOrEqualTo|equals|doesNotEqual
        /// </summary>
        public ComboFilteringCondition? FilteringCondition
        {
            get { return GetStringEnum<ComboFilteringCondition>("filteringCondition"); }
            set { SetCamelizedStringEnum<ComboFilteringCondition>("filteringCondition", value); }
        }

        /// <summary>
        /// Gets sets filtering logic.
        /// Type="OR|AND"
        /// </summary>
        public ComboFilteringLogic? FilteringLogic
        {
            get { return GetStringEnum<ComboFilteringLogic>("filteringLogic"); }
            set { SetString("filteringLogic", value.ToString().ToUpperInvariant()); }
        }

        /// <summary>
        /// Sets gets functionality mode.
        /// editable Type="string" Allows to modify value by edit field and drop-down list.
        /// dropdown Type="string" Allows to modify value by drop-down list only.
        /// readonlylist Type="string" Allows to open list, but does not allow any changes in field or selection in drop-down list. If selection is not set, then first item in dataSource is automatically selected.
        /// readonly Type="string" Does not allow to open list or change value in field. If selection is not set, then first item in dataSource is automatically selected.
        /// </summary>
        public ComboMode? Mode
        {
            get { return GetStringEnum<ComboMode>("mode"); }
            set { SetStringEnum<ComboMode>("mode", value); }
        }

        /// <summary>
        /// Gets sets condition used for highlighting of matching parts in items of drop-down list.
        /// multi Type="string" multiple matches in a single item are rendered.
        /// contains Type="string" match at any position in item is rendered.
        /// startsWith Type="string" only match which starts from the beginning of text is rendered.
        /// full Type="string" only fully matched items are rendered.
        /// null Type="object" matches are not rendered.
        /// </summary>
        public ComboHighlightMatchesMode? HighlightMatchesMode
        {
            get { return GetStringEnum<ComboHighlightMatchesMode>("highlightMatchesMode"); }
            set { SetCamelizedStringEnum<ComboHighlightMatchesMode>("highlightMatchesMode", value); }
        }

        /// <summary>
        /// Gets sets drop down opening orientation for the drop down list when open button is clicked.
        /// 'auto' Type="string" Calculate orientation depending on combo position.
        /// 'top' Type="string" Top orientation.
        /// 'bottom' Type="string" Bottom orientation.
        /// </summary>
        public ComboDropDownOrientation? DropDownOrientation
        {
            get { return GetStringEnum<ComboDropDownOrientation>("dropDownOrientation"); }
            set { SetStringEnum<ComboDropDownOrientation>("dropDownOrientation", value); }
        }
        #endregion

        #region Property: DataView
        /// <summary>
        /// the DataView property contains the filtered and transformed data records after data binding and all feature transformations
        /// have been applied
        /// </summary>
        [HtmlAttributeNotBound]
        public LargeJsonResult DataView
        {
            get
            {
                return this._dataView;
            }
            set
            {
                this._dataView = value;
            }
        }
        #endregion

        #region Properties: ValidatorOptions, LoadOnDemandSettings, MultiSelection, InitialSelectedItems
        /// <summary>
        /// Sets validator options.
        /// Note: this option will have effect only when application registers ig.ui.validator.js and ig.ui.validator.css.
        /// </summary>
        [HtmlAttributeNotBound]
        public EditorValidatorOptions ValidatorOptions
        {
            get { return GetModel<EditorValidatorOptions>("validatorOptions"); }
            set { SetModel("validatorOptions", value); }
        }

        /// <summary>
        /// Sets load on demand settings.
        /// If CascadingSettings.ParentComboKey is set, then LoadOnDemand is not supported.
        /// </summary>
        [HtmlAttributeNotBound]
        public ComboLoadOnDemandSettings LoadOnDemandSettings
        {
            get { return GetModel<ComboLoadOnDemandSettings>("loadOnDemandSettings"); }
            set { SetModel("loadOnDemandSettings", value); }
        }

        /// <summary>
        /// Gets sets object specifying multi selection feature options. 
        /// The object has following properties enabled, addWithKeyModifier, showCheckboxes and itemSeparator. 
        /// Set enabled to true to turn multi selection on. 
        /// Set addWithKeyModifier to true to disable the additive selection, then additive selection can be done by ctrl + mouse click / enter.
        /// Set showCheckboxes to true to render check boxes in front of each drop down item. 
        /// Use itemSeparator to set what string to be rendered between items in field. 
        /// Note showCheckboxes and itemSeparator has effect only if multi selection is enabled.
        /// </summary>
        [HtmlAttributeNotBound]
        public ComboMultiSelectionSettings MultiSelectionSettings
        {
            get { return GetModel<ComboMultiSelectionSettings>("multiSelection"); }
            set { SetModel("multiSelection", value); }
        }

        /// <summary>
        /// A list of initial selected items
        /// </summary>
        [HtmlAttributeNotBound]
        public List<ComboInitialSelectedItemsSettings> InitialSelectedItemsSettings
        {
            get { return GetIEnumerable<List<ComboInitialSelectedItemsSettings>>("initialSelectedItems"); }
            set { SetIEnumerable("initialSelectedItems", value); }
        }

        /// <summary>
        /// Gets sets object specifying grouping feature options. The option has key and dir properties
        /// </summary>
        [HtmlAttributeNotBound]
        public ComboGrouping Grouping
        {
            get { return GetModel<ComboGrouping>("grouping"); }
            set { SetModel("grouping", value); }
        }
        #endregion

        #region IsRemoteLOD
        internal bool IsRemoteLOD()
        {
            ComboLoadOnDemandSettings lod = this.LoadOnDemandSettings;
            if (lod == null || lod.Enabled != true)
                return false;
            return this._dataSource == null || !(this._dataSource is string);
        }
        #endregion

        #region AdjustData
        internal void AdjustData(IQueryCollection queryString)
        {
            bool remoteLod = this.IsRemoteLOD();
            bool request = queryString != null;
            int totalCount = -1;
            ComboLoadOnDemandSettings lod = this.LoadOnDemandSettings;

            //Z.K In order to have load on demand setting when _createWidget
            if (this.LoadOnDemandSettings.Enabled == null) this.LoadOnDemandSettings.Enabled = false;

            if (!this._remote)
                this._remote = request || !string.IsNullOrEmpty(this.DataSourceUrl) || remoteLod || this.FilteringType == ComboFilteringType.Remote;
            if (this._remote)
            {
                if (!this._remoteData)
                    this.DataBind();
                this._remoteData = true;
                if (remoteLod)
                {
                    lod.SetOption("pageIndexUrlKey", INDEX_KEY);
                    lod.SetOption("pageSizeUrlKey", SIZE_KEY);
                }
            }
            if (this._dataView == null)
                this.DataBind();
            object data = (this._dataView == null) ? null : this._dataView.Value;
            IQueryable queryable = (remoteLod || request) ? (data as IQueryable) : null;
            if (queryable != null)
            {
                totalCount = queryable.Count();
                this.totalCountAll = Math.Max(this.totalCountAll, totalCount);
                int pageIndex = -1, pageSize = -1;
                if (request)
                {

                    string sizeStr = queryString[SIZE_KEY], indexStr = queryString[INDEX_KEY];
                    if (!string.IsNullOrEmpty(sizeStr) && !string.IsNullOrEmpty(indexStr) && char.IsDigit(sizeStr[0]) && char.IsDigit(indexStr[0]))
                    {
                        pageIndex = int.Parse(indexStr);
                        this.pageSize = pageSize = int.Parse(sizeStr);
                    }
                }
                else if (lod != null)
                {
                    pageIndex = 0;
                    int? pSize = lod.PageSize;
                    pageSize = (pSize == null) ? ComboLoadOnDemandSettings.PAGE_SIZE : (int)pSize;
                }
                if (pageSize > 0 && pageIndex > -1)
                {
                    data = queryable.Skip((pageIndex * pageSize)).Take(pageSize);
                    if (!request)
                        this._dataSource = this._dataOut = data;
                }
            }
            if (this._dataView != null && this._remote)
            {
                this.totalCount = totalCount;
                this._dataView.Value = data;
            }
            if (request)
                return;
            data = this._dataOut;
            if (data is string)
            {
                if (string.IsNullOrEmpty((string)data))
                    data = null;
                else
                {
                    this.SetString("dataSource", (string)data);
                    return;
                }
            }
            if (data == null)
                this.SetJSLiteral("dataSource", "null");
            else
            {
                this.SetJSLiteral("dataSource", JsonConvert.SerializeObject(data));
                if (totalCount >= 0)
                    this.SetInt("_total", totalCount);
                if (this.totalCountAll >= 0)
                    this.SetInt("_totalAll", this.totalCountAll);
            }
        }
        #endregion

        #region JsonFromModelStore, DataBind
        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            this.AdjustData(null);
            return base.JsonFromModelStore(store);
        }
        /// <summary>
        /// That method refreshes the value of data source passed to the client.
        /// </summary>
        public void DataBind()
        {
            object ds = this.DataSource;
            this.DataView = null;
            if (ds != null && ds is string)
            {
                this._dataOut = ds;
                return;
            }
            IEnumerable data = this.CompactData == true ? ds as IEnumerable : null;
            if (data != null)
            {
                this.DataView = this.GetCompact(data);
                if (this.DataView != null)
                {
                    ds = this.DataView.Value;
                }
            }
            if (this.DataView == null)
            {
                // K.D. June 10th, 2014 Bug #171369 CompactData option doesn't work for MVC web service
                IQueryable queryable = null;
                if (ds is IQueryable)
                    queryable = ds as IQueryable;
                else if (ds is IEnumerable)
                    queryable = ((IEnumerable)ds).AsQueryable();
                if (queryable != null)
                {
                    this.DataView = new ComboJsonResult(this, ds);
                    ds = this.DataView.Value;
                }
            }
            this._dataOut = ds;
        }
        #endregion

        #region Helper
        internal IHtmlHelper Helper
        {
            get { return this._helper; }
            set { this._helper = value; }
        }
        #endregion

        #region AddOption
        internal void AddOption(string key, string value)
        {
            this.SetString(key, value);
        }
        #endregion

        #region GetStringOption
        internal string GetStringOption(string key)
        {
            return this.GetString(key);
        }
        #endregion

        #region ToStr, IsNum
        private static string ToStr(object val)
        {
            return ToStr(val, true);
        }
        private static string ToStr(object val, bool client)
        {
            if (val == null)
                return "null";
            if (val is DateTime)
            {
                DateTime d = (DateTime)val;
                if (d.Equals(DateTime.MinValue))
                    return "null";
                return string.Format(client ? "new Date({0},{1},{2},{3},{4},{5},{6})" : "{0}-{1}-{2}-{3}-{4}-{5}-{6}", ToStr(d.Year), ToStr(d.Month - 1), ToStr(d.Day), ToStr(d.Hour), ToStr(d.Minute), ToStr(d.Second), ToStr(d.Millisecond));
            }
            if (IsNum(val))
            {
                try
                {
                    double num = (double)System.Convert.ChangeType(val, typeof(double));
                    if (double.IsNaN(num))
                        return "null";
                    return num.ToString(System.Globalization.CultureInfo.InvariantCulture);
                }
                catch
                {
                }
            }
            string str = val.ToString();
            str = str.Replace("'", "\\'");
            if (client)
                return "'" + str + "'";
            return str;
        }
        private static bool IsNum(object val)
        {
            return val is int || val is long || val is float || val is double || val is uint ||
                val is short || val is ulong || val is decimal || val is byte || val is sbyte ||
                val is Int16 || val is Int32 || val is Int64 || val is Double;
        }
        #endregion

        #region GetCompact
        private LargeJsonResult GetCompact(IEnumerable data)
        {
            List<Hashtable> rows = new List<Hashtable>();
            string name, valKey = this.ValueKey, textKey = this.TextKey;
            if (string.IsNullOrEmpty(valKey))
                valKey = data is IEnumerable<SelectListItem> ? "Value" : null;
            if (string.IsNullOrEmpty(textKey))
                textKey = data is IEnumerable<SelectListItem> ? "Text" : valKey;
            int count = (valKey == null || valKey.Equals(textKey)) ? 1 : 2;
            PropertyInfo prop1 = null, prop2 = null, prop3 = null;
            bool primitive = false;
            foreach (object record in data)
            {
                if (record == null)
                    continue;
                Hashtable r = new Hashtable();
                if (prop1 == null && !primitive)
                {
                    Type Type = record.GetType();
                    if (record is string || record is DateTime || Type.GetTypeInfo().IsPrimitive)
                    {
                        //if (record is DateTime && this.ValueKeyType == null)
                        //{
                        //    this.ValueKeyType = ComboDataType.Date;
                        //}
                        this.ValueKey = "x";
                        primitive = true;
                    }
                    else
                    {
                        if (Type.GetTypeInfo().IsEnum)
                            return null;
                        PropertyInfo[] properties = Type.GetProperties();
                        foreach (PropertyInfo prop in properties)
                        {
                            name = prop.Name;
                            if (valKey == null)
                                valKey = name;
                            if (prop1 == null && valKey == name)
                                prop1 = prop;
                            if (prop2 == null && textKey == name)
                                prop2 = prop;
                        }
                        if (prop1 == null)
                            return null;
                        //if (this.ValueKeyType == null)
                        //{
                        //    string fname = prop1.PropertyType.FullName;
                        //    if (fname.IndexOf("DateTime") > 0)
                        //        this.ValueKeyType = ComboDataType.Date;
                        //    else if (fname.IndexOf(".Int") > 0 || fname.IndexOf(".Double") > 0 || fname.IndexOf(".Single") > 0)
                        //        this.ValueKeyType = ComboDataType.Number;
                        //}
                    }
                }
                if (primitive)
                    r["x"] = record;
                else
                {
                    if (prop1 != null)
                        r[prop1.Name] = prop1.GetValue(record, null);
                    if (prop2 != null)
                        r[prop2.Name] = prop2.GetValue(record, null);
                    if (prop3 != null)
                        r[prop3.Name] = prop3.GetValue(record, null);
                }
                rows.Add(r);
            }
            object dataObj = rows;
            if (this._remote)
                dataObj = rows.AsQueryable();
            return new ComboJsonResult(this, dataObj);
        }
        #endregion
    }
}