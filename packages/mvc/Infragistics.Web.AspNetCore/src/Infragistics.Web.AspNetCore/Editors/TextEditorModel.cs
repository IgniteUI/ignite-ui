#region using
using System;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model used by TextEditor.
    /// </summary>
    public class TextEditorModel : BaseEditorModel
    {
        public TextEditorModel() :
            base()
        {

        }

        public TextEditorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        /// <summary>
        /// Sets option to show drop-down or spin buttons.
        /// </summary>
        public TextEditorButtonType? ButtonType
        {
            get
			{
				string value = this.GetString("buttonType");
				if (value != null && value.Contains(","))
				{
					value = value.Replace(",", "and");
					return (TextEditorButtonType?)Enum.Parse(typeof(TextEditorButtonType), value, true);
				}
				return GetStringEnum<TextEditorButtonType>("buttonType");
			}
			set
			{
				string val = value.ToString().ToLowerInvariant();
				if (val.Contains("and"))
				{
					val = val.Replace("and", ",");
					SetString("buttonType", val);
				}
				else
				{
					SetStringEnum<TextEditorButtonType>("buttonType", value);
				}
			}
        }

        /// <summary>
        /// Sets list of items used for drop-down list and for filtering keyboard entries.
        /// </summary>
        public List<object> ListItems
        {
            get { return GetIEnumerable<List<object>>("listItems"); }
            set { SetIEnumerable<List<object>>("listItems", value); }
        }

        /// <summary>
        /// 
        /// </summary>
        public int ListItemHoverDuration
        {
            get { return this.GetValue<int>("listItemHoverDuration"); }
            set { this.SetValue<int>("listItemHoverDuration", value); }
        }

        /// <summary>
        /// Sets gets custom width of drop-down list in pixels. If value is equal to 0 or negative, then the width of editor is used.
        /// </summary>
        public int ListWidth
        {
            get { return this.GetValue<int>("listWidth"); }
            set { this.SetValue<int>("listWidth", value); }
        }

        /// <summary>
        /// Sets gets maximum length of text which can be entered by user.
        /// Negative values or 0 disables that behavior.
        /// </summary>
        public int MaxLength
        {
            get { return this.GetValue<int>("maxLength"); }
            set { this.SetValue<int>("maxLength", value); }
        }

        /// <summary>
        /// Sets gets location of drop-down list.
        /// Value false will create html element for list as a child of main html element.
        /// Value true creates list as a child of body.
        /// </summary>
        public bool DropDownAttachedToBody
        {
            get { return this.GetValue<bool>("dropDownAttachedToBody"); }
            set { this.SetValue<bool>("dropDownAttachedToBody", value); }
        }

        /// <summary>
        /// Gets sets show/hide drop-down list animation duration in milliseconds.
        /// </summary>
        public int DropDownAnimationDuration
        {
            get { return this.GetValue<int>("dropDownAnimationDuration"); }
            set { this.SetValue<int>("dropDownAnimationDuration", value); }
        }

        /// <summary>
        /// Gets sets how many items should be shown at once. 
        /// <p class="body"> 
        /// Notes: That option is overwritten if the number of list items is less than the value. In that case the height of the dropdown is adjusted to the number of items. 
        /// </p>
        /// </summary>
        public int VisibleItemsCount
        {
            get { return this.GetValue<int>("visibleItemsCount"); }
            set { this.SetValue<int>("visibleItemsCount", value); }
        }

        /// <summary>
        /// Sets gets ability to enter only specific characters in input-field from keyboard and on paste.
        /// <p class="body"> 
        /// Notes:
        /// If "excludeKeys" option contains same characters as this option, then "excludeKeys" has priority.
        /// Letters should be set in upper case.
        /// Making difference between upper and lower case is not supported.
        /// </p>
        /// </summary>
        public string IncludeKeys
        {
            get { return this.GetString("includeKeys"); }
            set { this.SetString("includeKeys", value); }
        }

        /// <summary>
        /// Sets gets ability to prevent entering specific characters from keyboard or on paste.
        /// <p class="body"> 
        /// Notes:
        /// If a character is specified in "includeKeys" option also, then "excludeKeys" has priority
        /// Letters should be set in upper case.
        /// Making difference between upper and lower case is not supported.
        /// </p>
        /// </summary>
        public string ExcludeKeys
        {
            get { return this.GetString("excludeKeys"); }
            set { this.SetString("excludeKeys", value); }
        }

        /// <summary>
        /// Sets text alignment in editor.
        /// </summary>
        public TextEditorTextAlignment? TextAlign
        {
            get { return GetStringEnum<TextEditorTextAlignment>("textAlign"); }
            set { SetStringEnum<TextEditorTextAlignment>("textAlign", value); }
        }

        /// <summary>
        /// Sets gets text which appears in editor when editor has no focus and "value" in editor is null or empty string.
        /// </summary>
        public string PlaceHolder
        {
            get { return this.GetString("placeHolder"); }
            set { this.SetString("placeHolder", value); }
        }

        /// <summary>
        /// Sets type of selection when editor gets focus.
        /// </summary>
        public TextEditorSelectionOnFocus? SelectionOnFocus
        {
            get { return GetStringEnum<TextEditorSelectionOnFocus>("selectionOnFocus"); }
            set { SetCamelizedStringEnum<TextEditorSelectionOnFocus>("selectionOnFocus", value); }
        }

        /// <summary>
        /// Sets gets text mode of editor such as: single-line text editor, password editor or multiline editor.
        /// If based element (selector) is TEXTAREA, then it is used as input-field.
        /// If based element is INPUT, then it is used as input-field.
        /// </summary>
        public TextEditorTextMode? TextMode
        {
            get { return GetStringEnum<TextEditorTextMode>("textMode"); }
            set { SetStringEnum<TextEditorTextMode>("textMode", value); }
        }

        /// <summary>
        /// Enables circular spin: after the last item is list, the first item in list is used as next item.
        /// </summary>
        public bool SpinWrapAround
        {
            get { return this.GetValue<bool>("spinWrapAround"); }
            set { this.SetValue<bool>("spinWrapAround", value); }
        }

        /// <summary>
        /// Sets the ability to allow values only set into the list items. This validation is done only when the editor is blurred, or enter key is pressed
        /// </summary>
        public bool IsLimitedToListValues
        {
            get { return this.GetValue<bool>("isLimitedToListValues"); }
            set { this.SetValue<bool>("isLimitedToListValues", value); }
        }

        /// <summary>
        /// Sets the editor to revert value to previous value in case of not valid value on blur, or enter key. If set to false clear is called.
        /// </summary>
        public bool RevertIfNotValid
        {
            get { return this.GetValue<bool>("revertIfNotValid"); }
            set { this.SetValue<bool>("revertIfNotValid", value); }
        }

        /// <summary>
        /// Sets the ability of the editor to prevent form submission on enter key pressed.
        /// </summary>
        public bool PreventSubmitOnEnter
        {
            get { return this.GetValue<bool>("preventSubmitOnEnter"); }
            set { this.SetValue<bool>("preventSubmitOnEnter", value); }
        }

        /// <summary>
        /// Sets opening orientation for the drop down list.
        /// </summary>
        public EditorDropDownOrientation? DropDownOrientation
        {
            get { return GetStringEnum<EditorDropDownOrientation>("dropDownOrientation"); }
            set { SetStringEnum<EditorDropDownOrientation>("dropDownOrientation", value); }
        }

        /// <summary>
        /// Sets gets ability to convert input characters to upper case (true) or keeps characters as they are (false). 
        /// That option has effect only while keyboard entries and paste.
        /// </summary>
        public bool ToUpper
        {
            get { return this.GetValue<bool>("toUpper"); }
            set { this.SetValue<bool>("toUpper", value); }
        }

        /// <summary>
        /// Sets gets ability to convert input characters to lower case (true) or keeps characters as they are (false). 
        /// That option has effect only while keyboard entries and paste. 
        /// </summary>
        public bool ToLower
        {
            get { return this.GetValue<bool>("toLower"); }
            set { this.SetValue<bool>("toLower", value); }
        }

        /// <summary>
        /// Sets strings used for button titles.
        /// Note: Locale properties take priority over those defined in $.ig.Editor.locale in localization script files.
        /// </summary>
        public new EditorLocaleOptions Locale
        {
            get { return this.GetModel<EditorLocaleOptions>("locale"); }
            set { this.SetModel<EditorLocaleOptions>("locale", value); }
        }

        /// <summary>
        /// Sets the ability to limit the editor to be used only as a dropdown list. When set to true the editor input is not editable.
        /// Note: In case there are no list items - the editor will remain readonly
        /// </summary>
        public bool DropDownOnReadOnly
        {
            get { return this.GetValue<bool>("dropDownOnReadOnly"); }
            set { this.SetValue<bool>("dropDownOnReadOnly", value); }
        }


        /// <summary>
        /// Disables default notifications for basic validation scenarios built in the editors such as required list selection, value wrapping around or spin limits.
        /// </summary>
        public bool SuppressNotifications
        {
            get { return this.GetValue<bool>("suppressNotifications"); }
            set { this.SetValue<bool>("suppressNotifications", value); }
        }

		/// <summary>
		/// Gets/Sets whether the onscreen keyboard (if available on device) should be shown when the dropdown button is clicked/tapped. This option prevents initial focus or removes it when the drop button is clicked/tapped.
		/// Note: The option does not perform device detection so its behavior is always active if enabled.
		/// Note: When drop down is opened the only way to close it will be using the drop down button (this is not valid for the DatePicker).
		/// </summary>
		public bool SuppressKeyboard
		{
			get { return this.GetValue<bool>("suppressKeyboard"); }
			set { this.SetValue<bool>("suppressKeyboard", value); }
		}

		/// <summary>
		/// The name of the widget this model will instantiate.
		/// </summary>
		public override string WidgetName
        {
            get { return "igTextEditor"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "TextEditor"; }
        }

        // TODO: Remove Utility methods from this model (also duplicates/diff casts in Numerinc, Date and Ratings)

        #region GetClientValue
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="request">Reference to HttpRequest</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static string GetClientValue(HttpRequest request, string name)
        {
            IQueryCollection names = request.Query;
            return (names == null) ? new Microsoft.Extensions.Primitives.StringValues("") : names[name];
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="controller">Reference to controller</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static string GetClientValue(Controller controller, string name)
        {
            if (controller == null || controller.Request == null)
                return null;
            IQueryCollection names = controller.Request.Query;
            return (names == null) ? new Microsoft.Extensions.Primitives.StringValues("") : names[name];
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static string GetClientValue(HtmlHelper helper, string name)
        {
            return TextEditorModel.StringFromClient(helper, name);
        }
        #endregion

        #region StringFromClient
        internal static string StringFromClient(IHtmlHelper helper, string name)
        {
            return TextEditorModel.StringFromClient(helper, name, null);
        }
        internal static string StringFromClient(IHtmlHelper helper, string name, object request)
        {
            IQueryCollection names = null;
            if (request == null && helper != null && helper.ViewContext != null && helper.ViewContext.HttpContext != null)
                request = helper.ViewContext.HttpContext.Request;
            if (request == null)
                //request = System.Web.HttpContext.Current.Request;
                if (request is HttpRequest)
                    names = ((HttpRequest)request).Query;
                else if (request is HttpRequest)
                    names = ((HttpRequest)request).Query;
            return (names == null) ? new Microsoft.Extensions.Primitives.StringValues("") : names[name];
        }
        #endregion
    }
}