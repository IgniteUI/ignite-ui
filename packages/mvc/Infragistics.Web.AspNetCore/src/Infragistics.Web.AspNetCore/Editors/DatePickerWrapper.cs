#region using
using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="DatePickerModel"/> model.
    /// </summary>
    public class DatePickerWrapper : DatePickerWrapperBase<DatePickerModel, DatePickerWrapper>
    {
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="DatePickerModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public DatePickerWrapper(IHtmlHelper helper) : base(helper) { }
        #endregion

        #region Methods
        /// <summary>
        /// Render the editor with the accumulated model changes in the wrapper.
        /// </summary>
        /// <param name="useExistingElement">Flag to skip rendering the HTML element to initialize the control on.</param>
        /// <returns>HTML which creates the widget.</returns>
        public HtmlString Render(bool useExistingElement = false)
        {
            return base.RenderInternal(useExistingElement);
        }

		/// <summary>
		/// <see cref="DatePickerModel.DatepickerOptions"/>
		/// </summary>
		/// <param name="datepickerOptions">Anonymous obejct with settings accepted by the jQuery UI datepicker, like: new { showOtherMonths = true, selectOtherMonths = true }</param>
		/// <returns></returns>
		[Obsolete("This method is deprecated. Use DataPickerOptions instead.")]
		public DatePickerWrapper DatepickerOptions(object datepickerOptions)
		{
			return this.DatePickerOptionsInternal(datepickerOptions);
		}
		#endregion
	}

    /// <summary>
    /// Internal generic wrapper for the <see cref="DatePickerModel"/> model.
    /// </summary>
    public class DatePickerWrapperBase<T, TOut> : DateEditorWrapperBase<T, TOut>
        where T : DatePickerModel, new()
        where TOut : DatePickerWrapperBase<T, TOut>
    {
        #region Constructor
        internal DatePickerWrapperBase(IHtmlHelper helper) : base(helper) { }
		#endregion //Overrides

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="DatePickerModel.DatepickerOptions"/>
		/// </summary>
		/// <param name="datepickerOptions"></param>
		/// <returns></returns>
		public TOut DateickerOptions(IDictionary<string, object> datepickerOptions)
		{
#pragma warning disable CS0618 // the deprecated dictionary form of the options, kept for compatibility
			this.Model.DatepickerOptions = datepickerOptions;
#pragma warning restore CS0618
			return this as TOut;
		}

		/// <summary>
		/// Keep internal for Grid options, HTML helper not available
		/// </summary>
		internal TOut DatePickerOptionsInternal(object datepickerOptions)
		{
#pragma warning disable CS0618 // the deprecated dictionary form of the options, kept for compatibility
			this.Model.DatepickerOptions = HtmlHelper.AnonymousObjectToHtmlAttributes(datepickerOptions);
#pragma warning restore CS0618
			//this._helper.AnonymousObjectToAttributes(datepickerOptions);
			return this as TOut;
		}

		/// <summary>
		/// <see cref="DatePickerModel.DatePickerOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public TOut DatePickerOptions(Action<DatePickerOptionsWrapper> wrapperAction)
		{
			if (wrapperAction == null)
				this.Model.DatePickerOptions = null;
			else
			{
				DatePickerOptionsWrapper wrapper = new DatePickerOptionsWrapper(this.Model.DatePickerOptions);
				wrapperAction(wrapper);
			}
			return this as TOut;
		}
		#endregion //Setters (Chaining)

		#region Methods
		internal override HtmlString RenderInternal(bool useExistingElement = false)
        {
            return new HtmlString(new BaseEditorRenderer<DatePickerModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion
    }
}