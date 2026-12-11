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
    /// Wrapper for <see cref="TextEditorModel"/> model.
    /// </summary>
    public class TextEditorWrapper : TextEditorWrapperBase<TextEditorModel, TextEditorWrapper>
    {
        #region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
        public TextEditorWrapper(HtmlHelper helper) : base(helper) { }
		#endregion

        #region Methods
        /// <summary>
        /// Render the editor with the accumulated model changes in the wrapper.
        /// </summary>
        /// <param name="useExistingElement">Flag to skip rendering the HTML element to initialize the control on.</param>
        /// <returns>HTML which creates the widget.</returns>
        public MvcHtmlString Render(bool useExistingElement = false)
        {
            return base.RenderInternal(useExistingElement);
        }
        #endregion
    }
	/// <summary>
    /// Internal generic wrapper for <see cref="TextEditorModel"/> model.
	/// </summary>
    public class TextEditorWrapperBase<T, TOut> : BaseEditorWrapper<T, TOut>
        where T : TextEditorModel, new()
        where TOut : TextEditorWrapperBase<T, TOut>
	{
        #region Constructor
        internal TextEditorWrapperBase(HtmlHelper helper) : base(helper) { }
        #endregion

		#region Setters (Chaining)

		/// <summary>
		/// <see cref="TextEditorModel.TextMode"/>
		/// </summary>
		/// <param name="textMode"></param>
		/// <returns></returns>
        public TOut TextMode(TextEditorTextMode textMode)
		{
			this.Model.TextMode = textMode;
			return this as TOut;
		}

		/// <summary>
        /// <see cref="TextEditorModel.MaxLength"/>
		/// </summary>
        /// <param name="maxLength"></param>
		/// <returns></returns>
        public TOut MaxLength(int maxLength)
		{
            this.Model.MaxLength = maxLength;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="TextEditorModel.ButtonType"/>
		/// </summary>
		/// <param name="buttonType"></param>
		/// <returns></returns>
        public TOut ButtonType(TextEditorButtonType? buttonType)
		{
			this.Model.ButtonType = buttonType;
			return this as TOut;
		}

		/// <summary>
        /// <see cref="TextEditorModel.TextAlign"/>
		/// </summary>
        /// <param name="textAlign"></param>
		/// <returns></returns>
        public TOut TextAlignment(TextEditorTextAlignment? textAlign)
		{
            this.Model.TextAlign = textAlign;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="TextEditorModel.SelectionOnFocus"/>
		/// </summary>
		/// <param name="selectionOnFocus"></param>
		/// <returns></returns>
        public TOut SelectionOnFocus(TextEditorSelectionOnFocus? selectionOnFocus)
		{
			this.Model.SelectionOnFocus = selectionOnFocus;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="TextEditorModel.IncludeKeys"/>
		/// </summary>
		/// <param name="includeKeys"></param>
		/// <returns></returns>
        public TOut IncludeKeys(string includeKeys)
		{
			this.Model.IncludeKeys = includeKeys;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="TextEditorModel.ExcludeKeys"/>
		/// </summary>
		/// <param name="excludeKeys"></param>
		/// <returns></returns>
        public TOut ExcludeKeys(string excludeKeys)
		{
			this.Model.ExcludeKeys = excludeKeys;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="TextEditorModel.ListItems"/>
		/// </summary>
		/// <param name="listItems"></param>
		/// <returns></returns>
        public TOut ListItems(List<object> listItems)
		{
			this.Model.ListItems = listItems;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="TextEditorModel.ListItemHoverDuration"/>
		/// </summary>
        /// <param name="listItemHoverDuration"></param>
		/// <returns></returns>
        public TOut ListItemHoverDuration(int listItemHoverDuration)
		{
            this.Model.ListItemHoverDuration = listItemHoverDuration;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="TextEditorModel.DropDownAttachedToBody"/>
        /// </summary>
        /// <param name="dropDownAttachedToBody"></param>
        /// <returns></returns>
        public TOut DropDownAttachedToBody(bool dropDownAttachedToBody)
        {
            this.Model.DropDownAttachedToBody = dropDownAttachedToBody;
            return this as TOut;
        }

		/// <summary>
		/// <see cref="TextEditorModel.ListWidth"/>
		/// </summary>
		/// <param name="listWidth"></param>
		/// <returns></returns>
        public TOut ListWidth(int listWidth)
		{
			this.Model.ListWidth = listWidth;
			return this as TOut;
		}

		/// <summary>
        /// <see cref="TextEditorModel.DropDownAnimationDuration"/>
		/// </summary>
		/// <param name="dropDownAnimationDuration"></param>
		/// <returns></returns>
        public TOut DropDownAnimationDuration(int dropDownAnimationDuration)
		{
            this.Model.DropDownAnimationDuration = dropDownAnimationDuration;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="TextEditorModel.VisibleItemsCount"/>
        /// </summary>
        /// <param name="visibleItemsCount"></param>
        /// <returns></returns>
        public TOut VisibleItemsCount(int visibleItemsCount)
        {
            this.Model.VisibleItemsCount = visibleItemsCount;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.PlaceHolder"/>
        /// </summary>
        /// <param name="placeHolder"></param>
        /// <returns></returns>
        public TOut PlaceHolder(string placeHolder)
        {
            this.Model.PlaceHolder = placeHolder;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.SpinWrapAround"/>
        /// </summary>
        /// <param name="spinWrapAround"></param>
        /// <returns></returns>
        public TOut SpinWrapAround(bool spinWrapAround)
        {
            this.Model.SpinWrapAround = spinWrapAround;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.IsLimitedToListValues"/>
        /// </summary>
        /// <param name="isLimitedToListValues"></param>
        /// <returns></returns>
        public TOut IsLimitedToListValues(bool isLimitedToListValues)
        {
            this.Model.IsLimitedToListValues = isLimitedToListValues;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.RevertIfNotValid"/>
        /// </summary>
        /// <param name="revertIfNotValid"></param>
        /// <returns></returns>
        public TOut RevertIfNotValid(bool revertIfNotValid)
        {
            this.Model.RevertIfNotValid = revertIfNotValid;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.PreventSubmitOnEnter"/>
        /// </summary>
        /// <param name="preventSubmitOnEnter"></param>
        /// <returns></returns>
        public TOut PreventSubmitOnEnter(bool preventSubmitOnEnter)
        {
            this.Model.PreventSubmitOnEnter = preventSubmitOnEnter;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.DropDownOrientation"/>
        /// </summary>
        /// <param name="dropDownOrientation"></param>
        /// <returns></returns>
        public TOut DropDownOrientation(EditorDropDownOrientation dropDownOrientation)
        {
            this.Model.DropDownOrientation = dropDownOrientation;
            return this as TOut;
        }

		/// <summary>
		/// <see cref="TextEditorModel.ToUpper"/>
		/// </summary>
		/// <param name="toUpper"></param>
		/// <returns></returns>
        public TOut ToUpper(bool toUpper)
		{
			this.Model.ToUpper = toUpper;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="TextEditorModel.ToLower"/>
		/// </summary>
		/// <param name="toLower"></param>
		/// <returns></returns>
        public TOut ToLower(bool toLower)
		{
			this.Model.ToLower = toLower;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="TextEditorModel.Locale"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <example>
        /// Example usage:
        /// <code>
        /// @(Html.Infragistics().TextEditor()
        ///     .Locale(x => x.ClearTitle("Reset")
        ///         .ButtonTitle("Show List")
        ///     ).Render())
        /// </code>
        /// </example>
        /// <returns></returns>
        public TOut Locale(Action<EditorLocaleOptionsWrapper> wrapperAction)
        {
            EditorLocaleOptionsWrapper wrapper = new EditorLocaleOptionsWrapper();
            wrapperAction(wrapper);

            this.Model.Locale = wrapper.Locale;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.DropDownOnReadOnly"/>
        /// </summary>
        /// <param name="dropDownOnReadOnly"></param>
        /// <returns></returns>
        public TOut DropDownOnReadOnly(bool dropDownOnReadOnly)
        {
            this.Model.DropDownOnReadOnly = dropDownOnReadOnly;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.SuppressNotifications"/>
        /// </summary>
        /// <param name="suppressNotifications"></param>
        /// <returns></returns>
        public TOut SuppressNotifications(bool suppressNotifications)
        {
            this.Model.SuppressNotifications = suppressNotifications;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="TextEditorModel.SuppressKeyboard"/>
        /// </summary>
        /// <param name="supress"></param>
        /// <returns></returns>
        public TOut SuppressKeyboard(bool supress)
        {
            this.Model.SuppressKeyboard = supress;
            return this as TOut;
        }
		#endregion //Setters (Chaining)

        #region Methods
        internal override MvcHtmlString RenderInternal(bool useExistingElement = false)
        {
            return MvcHtmlString.Create(new BaseEditorRenderer<TextEditorModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion
    }
}