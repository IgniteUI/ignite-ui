#region using
using System;

using System.Text;

using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model used by DatePicker.
    /// </summary>
    public class DatePickerModel : DateEditorModel
    {
        public DatePickerModel() :
            base()
        {

        }

        public DatePickerModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

		#region Public Properties
		/// <summary>
		///  Sets gets options supported by the jquery.ui.datepicker. Only options related to drop-down calendar are supported.
		/// </summary>
		[Obsolete("This property is deprecated. Use DataPickerOptions instead.")]
		public IDictionary<string, object> DatepickerOptions
        {
            get { return this.GetValue<IDictionary<string, object>>("datepickerOptions"); }
            set { this.SetValue<IDictionary<string, object>>("datepickerOptions", value); }
        }

		/// <summary>
		///  Sets gets options supported by the jquery.ui.datepicker. Only options related to drop-down calendar are supported.
		/// </summary>
		public DatePickerOptions DatePickerOptions
		{
			get { return this.GetModel<DatePickerOptions>("datepickerOptions"); }
			set { this.SetModel<DatePickerOptions>("datepickerOptions", value); }
		}

		/// <summary>
		/// The name of the widget this model will instantiate.
		/// </summary>
		public override string WidgetName
        {
            get { return "igDatePicker"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "DatePicker"; }
        }
        #endregion // Public Properties
    }
}