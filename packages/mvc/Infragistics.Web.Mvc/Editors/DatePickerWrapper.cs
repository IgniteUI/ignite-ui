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
    /// Wrapper for <see cref="DatePickerModel"/> model.
    /// </summary>
    public class DatePickerWrapper : DatePickerWrapperBase<DatePickerModel, DatePickerWrapper>
    {
        #region Constructor
        /// <summary>
        /// Wrapper for <see cref="DatePickerModel"/> model.
        /// </summary>
        /// <param name="helper"></param>
        public DatePickerWrapper(HtmlHelper helper) : base(helper) { }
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
        internal DatePickerWrapperBase(HtmlHelper helper) : base(helper) { }
		#endregion //Overrides

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="DatePickerModel.DatepickerOptions"/>
		/// </summary>
		/// <param name="datepickerOptions"></param>
		/// <returns></returns>
		public TOut DateickerOptions(DatePickerOptions datepickerOptions)
        {
            this.Model.DatePickerOptions = datepickerOptions;
            return this as TOut;
        }

        /// <summary>
        /// Keep internal for Grid options, HTML helper not available
        /// </summary>
        internal TOut DatePickerOptionsInternal(object datepickerOptions)
        {
            if (datepickerOptions is DatePickerOptions)
                this.Model.DatePickerOptions = (DatePickerOptions)datepickerOptions;
            else
                this.Model.DatepickerOptions = this._helper.AnonymousObjectToAttributes(datepickerOptions);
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
				DatePickerOptionsWrapper wrapper = new DatePickerOptionsWrapper(this.Model.DatePickerOptions, this._helper);
				wrapperAction(wrapper);
			}
			return this as TOut;
		}
		#endregion //Setters (Chaining)

		#region Methods
		internal override MvcHtmlString RenderInternal(bool useExistingElement = false)
        {
            return MvcHtmlString.Create(new BaseEditorRenderer<DatePickerModel>(this._helper, this.Model).Render(useExistingElement));
        }
        #endregion
    }
}