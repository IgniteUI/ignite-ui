#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="ComboModel"/> model.
    /// </summary>
    public class ComboWrapper
    {
        #region Members
        private HtmlHelper _helper;
        #endregion

        #region Properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public ComboModel Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public ComboWrapper(HtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new ComboModel();
            this.Model.Helper = helper;
        }
        #endregion

        #region Setters: DataSource, DataBind
        /// <summary>
        /// <see cref="ComboModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource"></param>
        /// <returns></returns>
        public ComboWrapper DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }
        /// <summary>
        /// <see cref="ComboModel.DataSourceUrl"/>
        /// </summary>
        /// <param name="url"></param>
        /// <returns></returns>
        public ComboWrapper DataSourceUrl(string url)
        {
            this.Model.DataSourceUrl = url;
            return this;
        }


        /// <summary>
        /// <see cref="ComboModel.DataBind"/>
        /// </summary>
        /// <returns></returns>
        public ComboWrapper DataBind()
        {
            this.Model.DataBind();
            return this;
        }

        #endregion

        #region Setters: IDictionary
        /// <summary>
        /// <see cref="ComboModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public ComboWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }
        #endregion

        #region Setters: ClientEvents
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
#else
        /// <summary>
        /// <see cref="ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="events"></param>
        /// <returns></returns>
#endif
        public ComboWrapper ClientEvents(Dictionary<string, string> events)
        {
            this.Model.ClientEvents = events;
            return this;
        }
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#else
        /// <summary>
        /// <see cref="ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName"></param>
        /// <param name="jsFunction"></param>
        /// <returns></returns>
#endif
        public ComboWrapper AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this;
        }
        #endregion

        #region Setters: string
        /// <summary>
        /// <see cref="ComboModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public ComboWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public ComboWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns></returns>
        public ComboWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.DataSourceType"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public ComboWrapper DataSourceType(string type)
        {
            this.Model.DataSourceType = type;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.ResponseTotalRecCountKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboWrapper ResponseTotalRecCountKey(string key)
        {
            this.Model.ResponseTotalRecCountKey = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.ResponseDataKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboWrapper ResponseDataKey(string key)
        {
            this.Model.ResponseDataKey = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.ResponseContentType"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboWrapper ResponseContentType(string key)
        {
            this.Model.ResponseContentType = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.RequestType"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboWrapper RequestType(string key)
        {
            this.Model.RequestType = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.ValueKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboWrapper ValueKey(string key)
        {
            this.Model.ValueKey = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.TextKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboWrapper TextKey(string key)
        {
            this.Model.TextKey = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.ItemTemplate"/>
        /// </summary>
        /// <param name="template"></param>
        /// <returns></returns>
        public ComboWrapper ItemTemplate(string template)
        {
            this.Model.ItemTemplate = template;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.HeaderTemplate"/>
        /// </summary>
        /// <param name="template"></param>
        /// <returns></returns>
        public ComboWrapper HeaderTemplate(string template)
        {
            this.Model.HeaderTemplate = template; 
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.FooterTemplate"/>
        /// </summary>
        /// <param name="template"></param>
        /// <returns></returns>
        public ComboWrapper FooterTemplate(string template)
        {
            this.Model.FooterTemplate = template;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.InputName"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns></returns>
        public ComboWrapper InputName(string name)
        {
            this.Model.InputName = name;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.NoMatchFoundText"/>
        /// </summary>
        /// <param name="text"></param>
        /// <returns></returns>
        public ComboWrapper NoMatchFoundText(string text)
        {
            this.Model.NoMatchFoundText = text;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.PlaceHolder"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns></returns>
        public ComboWrapper PlaceHolder(string name)
        {
            this.Model.PlaceHolder = name;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.Format"/>
        /// </summary>
        /// <param name="format"></param>
        /// <returns></returns>
        public ComboWrapper Format(string format)
        {
            this.Model.Format = format;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.FilterExprUrlKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboWrapper FilterExprUrlKey(string key)
        {
            this.Model.FilterExprUrlKey = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.DropDownWidth"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public ComboWrapper DropDownWidth(string width)
        {
            this.Model.AddOption("dropDownWidth", width);
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.DropDownButtonTitle"/>
        /// </summary>
        /// <param name="dropDownButtonTitle"></param>
        /// <returns></returns>
        public ComboWrapper DropDownButtonTitle(string dropDownButtonTitle)
        {
            this.Model.DropDownButtonTitle = dropDownButtonTitle;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.ClearButtonTitle"/>
        /// </summary>
        /// <param name="clearButtonTitle"></param>
        /// <returns></returns>
        public ComboWrapper ClearButtonTitle(string clearButtonTitle)
        {
            this.Model.ClearButtonTitle = clearButtonTitle;
            return this;
        }
        #endregion

        #region Setters: bool

        /// <summary>
        /// <see cref="ComboModel.DropDownAttachedToBody"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper DropDownAttachedToBody(bool? enable)
        {
            this.Model.DropDownAttachedToBody = enable;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.Virtualization"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper Virtualization(bool? enable)
        {
            this.Model.Virtualization = enable;
            return this;
        }

        ///// <summary>
        ///// <see cref="ComboModel.MultiSelection"/>
        ///// </summary>
        ///// <param name="enable"></param>
        ///// <returns></returns>
        //public ComboWrapper MultiSelection(bool? enable)
        //{
        //    this.Model.MultiSelection = enable;
        //    return this;
        //}

        ///// <summary>
        ///// <see cref="ComboModel.ShowCheckboxes"/>
        ///// </summary>
        ///// <param name="enable"></param>
        ///// <returns></returns>
        //public ComboWrapper ShowCheckboxes(bool? enable)
        //{
        //    this.Model.ShowCheckboxes = enable;
        //    return this;
        //}

        /// <summary>
        /// <see cref="ComboModel.CaseSensitive"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper CaseSensitive(bool? enable)
        {
            this.Model.CaseSensitive = enable;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.AutoSelectFirstMatch"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper AutoSelectFirstMatch(bool? enable)
        {
            this.Model.AutoSelectFirstMatch = enable;
            return this;
        } 

        /// <summary>
        /// <see cref="ComboModel.CloseDropDownOnBlur"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper CloseDropDownOnBlur(bool? enable)
        {
            this.Model.CloseDropDownOnBlur = enable;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.DropDownOnFocus"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper DropDownOnFocus(bool? enable)
        {
            this.Model.DropDownOnFocus = enable;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.CloseDropDownOnSelect"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper CloseDropDownOnSelect(bool? enable)
        {
            this.Model.CloseDropDownOnSelect = enable;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.SelectItemBySpaceKey"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper SelectItemBySpaceKey(bool? enable)
        {
            this.Model.SelectItemBySpaceKey = enable;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.CompactData"/>
        /// </summary>
        /// <param name="compact"></param>
        /// <returns></returns>
        public ComboWrapper CompactData(bool? compact)
        {
            this.Model.CompactData = compact;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.PreventSubmitOnEnter"/>
        /// </summary>
        /// <param name="prevent"></param>
        /// <returns></returns>
        public ComboWrapper PreventSubmitOnEnter(bool? prevent)
        {
            this.Model.PreventSubmitOnEnter = prevent;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.SuppressKeyboard"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public ComboWrapper SuppressKeyboard(bool? enable)
        {
            this.Model.SuppressKeyboard = enable;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.EnableClearButton"/>
        /// </summary>
        /// <param name="enableClearButton"></param>
        /// <returns></returns>
        public ComboWrapper EnableClearButton(bool? enableClearButton)
        {
            this.Model.EnableClearButton = enableClearButton;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.Disabled"/>
        /// </summary>
        /// <param name="disabled"></param>
        /// <returns></returns>
        public ComboWrapper Disabled(bool? disabled)
        {
            this.Model.Disabled = disabled;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.AutoComplete"/>
        /// </summary>
        /// <param name="autoComplete"></param>
        /// <returns></returns>
        public ComboWrapper AutoComplete(bool? autoComplete)
        {
            this.Model.AutoComplete = autoComplete;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.AllowCustomValue"/>
        /// </summary>
        /// <param name="allowCustomValue"></param>
        /// <returns>self</returns>
        public ComboWrapper AllowCustomValue(bool? allowCustomValue)
        {
            this.Model.AllowCustomValue = allowCustomValue;
            return this;
        }
        #endregion

        #region Setters: int
        /// <summary>
        /// <see cref="ComboModel.DropDownWidth"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public ComboWrapper DropDownWidth(int? width)
        {
            this.Model.DropDownWidth = width;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.AnimationShowDuration"/>
        /// </summary>
        /// <param name="duration"></param>
        /// <returns></returns>
        public ComboWrapper AnimationShowDuration(int? duration)
        {
            this.Model.AnimationShowDuration = duration;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.AnimationHideDuration"/>
        /// </summary>
        /// <param name="duration"></param>
        /// <returns></returns>
        public ComboWrapper AnimationHideDuration(int? duration)
        {
            this.Model.AnimationHideDuration = duration;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.VisibleItemsCount"/>
        /// </summary>
        /// <param name="count"></param>
        /// <returns></returns>
        public ComboWrapper VisibleItemsCount(int? count)
        {
            this.Model.VisibleItemsCount = count;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.DelayFilteringOnKeyUp"/>
        /// </summary>
        /// <param name="delay"></param>
        /// <returns></returns>
        public ComboWrapper DelayFilteringOnKeyUp(int? delay)
        {
            this.Model.DelayFilteringOnKeyUp = delay;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.TabIndex"/>
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ComboWrapper TabIndex(int? index)
        {
            this.Model.TabIndex = index;
            return this;
        }
        
        #endregion

        #region Setters: enum

        /// <summary>
        /// <see cref="ComboModel.ResponseDataType"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public ComboWrapper ResponseDataType(ComboResponseDataType? type)
        {
            this.Model.ResponseDataType = type;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.FilteringType"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public ComboWrapper FilteringType(ComboFilteringType? type)
        {
            this.Model.FilteringType = type;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.FilteringCondition"/>
        /// </summary>
        /// <param name="condition"></param>
        /// <returns></returns>
        public ComboWrapper FilteringCondition(ComboFilteringCondition? condition)
        {
            this.Model.FilteringCondition = condition;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.FilteringLogic"/>
        /// </summary>
        /// <param name="logic"></param>
        /// <returns></returns>
        public ComboWrapper FilteringLogic(ComboFilteringLogic? logic)
        {
            this.Model.FilteringLogic = logic;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.Mode"/>
        /// </summary>
        /// <param name="mode"></param>
        /// <returns></returns>
        public ComboWrapper Mode(ComboMode? mode)
        {
            this.Model.Mode = mode;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.HighlightMatchesMode"/>
        /// </summary>
        /// <param name="mode"></param>
        /// <returns></returns>
        public ComboWrapper HighlightMatchesMode(ComboHighlightMatchesMode? mode)
        {
            this.Model.HighlightMatchesMode = mode;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.DropDownOrientation"/>
        /// </summary>
        /// <param name="orientation"></param>
        /// <returns></returns>
        public ComboWrapper DropDownOrientation(ComboDropDownOrientation? orientation)
        {
            this.Model.DropDownOrientation = orientation;
            return this;
        }
        #endregion

        #region Setter: ValidatorOptions, LoadOnDemandSettings, MultiSelectionSettings, Grouping
        /// <summary>
        /// <see cref="ComboModel.ValidatorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ComboWrapper ValidatorOptions(Action<EditorValidatorOptionsWrapper> wrapperAction)
        {
            if (wrapperAction == null)
                this.Model.ValidatorOptions = null;
            else
            {
                EditorValidatorOptionsWrapper wrapper = new EditorValidatorOptionsWrapper(this.Model.ValidatorOptions);
                wrapperAction(wrapper);
            }
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.LoadOnDemandSettings"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ComboWrapper LoadOnDemandSettings(Action<ComboLoadOnDemandSettingsWrapper> wrapperAction)
        {
            if (wrapperAction == null)
                this.Model.LoadOnDemandSettings = null;
            else
            {
                ComboLoadOnDemandSettingsWrapper wrapper = new ComboLoadOnDemandSettingsWrapper(this.Model.LoadOnDemandSettings);
                wrapperAction(wrapper);
            }
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.MultiSelectionSettings"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ComboWrapper MultiSelectionSettings(Action<ComboMultiSelectionSettingsWrapper> wrapperAction)
        {
            if (wrapperAction == null)
            {
                this.Model.MultiSelectionSettings = null;
            }
            else
            {
                ComboMultiSelectionSettingsWrapper wrapper = new ComboMultiSelectionSettingsWrapper(this.Model.MultiSelectionSettings);
                wrapperAction(wrapper);
            }
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.Grouping"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ComboWrapper Grouping(Action<ComboGroupingWrapper> wrapperAction)
        {
            if (wrapperAction == null)
            {
                this.Model.Grouping = null;
            }
            else
            {
                ComboGroupingWrapper wrapper = new ComboGroupingWrapper(this.Model.Grouping);
                wrapperAction(wrapper);
            }
            return this;
        }
        #endregion

        #region Setter: MultiSelectionSettings, ComboInitialSelectedItems
        /// <summary>
        /// 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public ComboWrapper MultiSelectionSettings(Action<ComboMultiSelectionSettingsBuilder> builder)
        {
            var s = new ComboMultiSelectionSettingsBuilder();
            builder(s);
            this.Model.MultiSelectionSettings = s.Settings;
            return this;
        }

        /// <summary>
        /// <see cref="ComboModel.InitialSelectedItemsSettings"/>
        /// </summary>
        /// <param name="list"></param>
        /// <returns></returns>
        public ComboWrapper ComboInitialSelectedItems(Action<ComboInitialSelectedItemsSettingsBuilder<ComboInitialSelectedItemsSettings>> list)
        {
            var b = new ComboInitialSelectedItemsSettingsBuilder<ComboInitialSelectedItemsSettings>();
            list(b);
            this.Model.InitialSelectedItemsSettings = b.Settings;
            return this;
        }
        #endregion

        #region Setters: SelectedIndexes, SelectedValues
        /// <summary>
        /// <see cref="ComboModel.SelectedIndexes"/>
        /// </summary>
        /// <param name="indexes"></param>
        /// <returns></returns>
        public ComboWrapper SelectedIndexes(int[] indexes)
        {
            this.Model.SelectedIndexes = indexes;
            return this;
        }
        /// <summary>
        /// <see cref="ComboModel.SelectedIndexes"/>
        /// </summary>
        /// <param name="values"></param>
        /// <returns></returns>
        public ComboWrapper SelectedValues(IEnumerable values)
        {
            this.Model.SelectedValues = values;
            return this;
        }
        #endregion

        #region Render
        /// <summary>
        /// Render the Combo widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A HTML span and a script tag that adds the combo widget to the span.</returns>
        public MvcHtmlString Render()
        {
            return MvcHtmlString.Create(new ComboRenderer(this._helper, this.Model).Render());
        }
        #endregion
    }
}