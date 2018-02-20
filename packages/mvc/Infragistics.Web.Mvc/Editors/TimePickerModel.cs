using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
	/// Model used by Time Picker.
	/// </summary>
    public class TimePickerModel : DateEditorModel
    {
        #region Public Properties
        /// <summary>
        /// Sets custom date format used for display mode (no focus state).
        /// </summary>
        public string TimeDisplayFormat
        {
            get { return this.GetString("timeDisplayFormat"); }
            set { this.SetString("timeDisplayFormat", value); }
        }

        /// <summary>
        /// Sets custom date format used for input/edit mode (focus state).
        /// </summary>
        public string TimeInputFormat
        {
            get { return this.GetString("timeInputFormat"); }
            set { this.SetString("timeInputFormat", value); }
        }

        /// <summary>
		/// Sets delta-value which is used to generate the drop-down items for the time picker. If value is set to negative value an exception is thrown. 
		/// Non integer values are parsed to integer.
		/// </summary>
		public TimePickerItemsDelta ItemsDeltaObject
        {
            get { return this.GetModel<TimePickerItemsDelta>("itemsDelta"); }
            set { this.SetModel<TimePickerItemsDelta>("itemsDelta", value); }
        }

        /// <summary>
        /// The name of the widget this model will instantiate.
        /// </summary>
        public override string WidgetName
        {
            get { return "igTimePicker"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "TimePicker"; }
        }
        #endregion //Public Properties
    }
}