#region using
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.Reflection;

using Microsoft.AspNetCore.Mvc.Rendering;
using Newtonsoft.Json;
using Microsoft.AspNetCore.Razor.TagHelpers;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Combo editor options for column updating.
    /// </summary>
    public class ColumnUpdatingComboEditorOptions : ModelBase
    {
        #region Members
        private object _dataSource;
        private bool? _compactData;
        #endregion

        #region Properties bool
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
        /// Set ability to use case sensitive or ignore case searching for matches defined by RenderMatchItems and FilteringCondition.
        /// </summary>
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
        /// Set ability to show drop-down list when Combo gets focus.
        /// </summary>
        /// <remarks>
        /// <p class="body">Note: that property is not related to FilteringType and FilteringCondition.</p>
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
        /// Set ability to select active item in list by Space key.
        /// </summary>
        public bool? SelectItemBySpaceKey
        {
            get { return GetBool("selectItemBySpaceKey"); }
            set { SetBool("selectItemBySpaceKey", value); }
        }

        /// <summary>
        /// Sets ability to send to client all data or only required data (TextKey and ValueKey).
        /// </summary>
        [HtmlAttributeName("ig-compact-data")]
        public bool? CompactData
        {
            get { return this._compactData; }
            set { this._compactData = value; }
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
        /// Set ability to show a button which allows to clear field.
        /// </summary>
        public bool? EnableClearButton
        {
            get { return GetBool("enableClearButton"); }
            set { SetBool("enableClearButton", value); }
        }

        /// <summary>
        /// Gets sets ability to autocomplete field from first matching item in list
        /// </summary>
        public bool? AutoComplete
        {
            get { return GetBool("autoComplete"); }
            set { SetBool("autoComplete", value); }
        }
        #endregion

        #region Properties object
        /// <summary>
        /// Set data source for data displayed in list.
        /// </summary>
        /// <remarks>
        /// <p class="body">The expected value is instance of IQueryable.<br></br>
        /// It also can be array of objects, which represent rows in list.<br></br>
        /// If value is string value, then it is assumed to be an url address which points to source of data.<br></br>
        /// Example: "http ://odata.netflix.com/Catalog/Titles?$format=json&amp;$callback=?"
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
            }
        }

        /// <summary>
        /// Sets validation options.
        /// </summary>
        public EditorValidatorOptions ValidatorOptions
        {
            get { return GetModel<EditorValidatorOptions>("validatorOptions"); }
            set { SetModel("validatorOptions", value); }
        }

        /// <summary>
        /// Sets load on demand settings.
        /// If CascadingSettings.ParentComboKey is set, then LoadOnDemand is not supported.
        /// </summary>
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
        public ComboMultiSelectionSettings MultiSelectionSettings
        {
            get { return GetModel<ComboMultiSelectionSettings>("multiSelection"); }
            set { SetModel("multiSelection", value); }
        }

        /// <summary>
        /// a list of initial selected items
        /// </summary>
        public List<ComboInitialSelectedItemsSettings> InitialSelectedItemsSettings
        {
            get { return GetIEnumerable<List<ComboInitialSelectedItemsSettings>>("initialSelectedItems"); }
            set { SetIEnumerable("initialSelectedItems", value); }
        }

        /// <summary>
        /// Gets sets object specifying grouping feature options. The option has key and dir properties
        /// </summary>
        public ComboGrouping Grouping
        {
            get { return GetModel<ComboGrouping>("grouping"); }
            set { SetModel("grouping", value); }
        }
        #endregion

        #region Properties string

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
        [HtmlAttributeName("ig-data-source-type")]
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
        [HtmlAttributeName("ig-response-data-key")]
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
        /// Sets name of column which contains the "value".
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
        /// Sets name of column which contains the displayed text.
        /// </summary>
        /// <remarks>
        /// <p class="body">If it is missing, then ValueKey will be used.</p>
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

        // N.A. 10/28/2013 Bug #155235: Add "ID", "ParentCombo" and "ParentComboKey" methods to allow defining Cascading Combo with MVC.
        /// <summary>
        /// Sets id of the combo
        /// </summary>
        public string ID
        {
            get { return GetString("id"); }
            set { SetString("id", value); }
        }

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
        #endregion

        #region Properties int

        /// <summary>
        /// Sets width of drop-down list in pixels.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 0 and width of combo is used.</p>
        /// </remarks>
        public int? DropDownWidth
        {
            get { return GetInt("dropDownWidth"); }
            set { SetInt("dropDownWidth", value); }
        }

        /// <summary>
        /// Sets duration of show drop-down list animation in milliseconds.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 400.</p>
        /// </remarks>
        public int? AnimationShowDuration
        {
            get { return GetInt("animationShowDuration"); }
            set { SetInt("animationShowDuration", value); }
        }

        /// <summary>
        /// Sets duration of hide drop-down list animation in milliseconds.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 400.</p>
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

        #region Properties enum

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
            set { SetStringEnum<ComboFilteringCondition>("filteringCondition", value); }
        }

        /// <summary>
        /// Gets sets filtering logic.
        /// Type="OR|AND"
        /// </summary>
        public ComboFilteringLogic? FilteringLogic
        {
            get { return GetStringEnum<ComboFilteringLogic>("filteringLogic"); }
            set { SetStringEnum<ComboFilteringLogic>("filteringLogic", value); }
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
            set { SetStringEnum<ComboHighlightMatchesMode>("highlightMatchesMode", value); }
        }

        /// <summary>
        /// Gets sets drop down opening orientation for the dorp down list when open button is clicked
        /// 'auto' Type="string" Calculate orientation depending on combo position
        /// 'top' Type="string" Top orientation
        /// 'bottom' Type="string" Bottom orientation
        /// </summary>
        public ComboDropDownOrientation? DropDownOrientation
        {
            get { return GetStringEnum<ComboDropDownOrientation>("dropDownOrientation"); }
            set { SetStringEnum<ComboDropDownOrientation>("dropDownOrientation", value); }
        }
        #endregion

        #region JsonFromModelStore
        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            this.DataBind();
            return base.JsonFromModelStore(store);
        }
        #endregion

        #region DataBind
        private void DataBind()
        {
            object ds = this._dataSource;
            LargeJsonResult dataView = null;
            if (ds != null && ds is string)
            {
                string str = (string)ds;
                if (str.Length > 0)
                    this.SetString("dataSource", str);
                else
                    this.SetJSLiteral("dataSource", "null");
                return;
            }
            IEnumerable data = this.CompactData != false ? ds as IEnumerable : null;
            if (data != null)
            {
                dataView = this.GetCompact(data);
                if (dataView != null)
                    ds = dataView.Value;
            }
            if (dataView == null)
            {
                IQueryable queryable = ds as IQueryable;
                if (queryable != null)
                {
                    dataView = DataUtils.QueryableToJSON(queryable);
                    ds = dataView.Value;
                }
            }
            if (ds != null)
            {
                this.SetJSLiteral("dataSource", JsonConvert.SerializeObject(ds));
            }
            else
                this.SetJSLiteral("dataSource", "null");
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
            PropertyInfo prop1 = null, prop2 = null;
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
                        //	this.ValueKeyType = ComboDataType.Date;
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
                }
                rows.Add(r);
            }
            LargeJsonResult result = new LargeJsonResult(rows);
            result.Value = rows;
            return result;
        }
        #endregion
    }
}