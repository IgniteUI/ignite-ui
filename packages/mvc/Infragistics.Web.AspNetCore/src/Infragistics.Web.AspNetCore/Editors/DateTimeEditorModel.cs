#region using
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model used by Date Editor.
    /// </summary>
    public class DateEditorModel : MaskEditorModel
    {
        public DateEditorModel() :
            base()
        {

        }

        public DateEditorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        #region Public Properties
        /// <summary>
        /// Sets custom date format used for display mode (no focus state).
        /// </summary>
        public string DateDisplayFormat
        {
            get { return this.GetString("dateDisplayFormat"); }
            set { this.SetString("dateDisplayFormat", value); }
        }

        /// <summary>
        /// Sets custom date format used for input/edit mode (focus state).
        /// </summary>
        public string DateInputFormat
        {
            get { return this.GetString("dateInputFormat"); }
            set { this.SetString("dateInputFormat", value); }
        }

        /// <summary>
        /// Sets minimum date which can be entered by user.
        /// Can be a DateTime, DateTimeOffset or a valid client date string/number representation.
        /// </summary>
        public object MinValue
        {
            get { return this.GetValue<object>("minValue"); }
            set { this.SetValue<object>("minValue", value); }
        }

        /// <summary>
        /// Sets maximum date which can be entered by user.
        /// Can be a DateTime, DateTimeOffset or a valid client date string/number representation.
        /// </summary>
        public object MaxValue
        {
            get { return this.GetValue<object>("maxValue"); }
            set { this.SetValue<object>("maxValue", value); }
        }

        /// <summary>
        /// Gets/Sets the value type returned by the get of value() method and option. Also affects how the value is stored for form submit.
        /// </summary>
        [HtmlAttributeName("ig-data-mode")]
        public new DateEditorDataMode? DataMode
        {
            get { return this.GetStringEnum<DateEditorDataMode>("dataMode"); }
            set { this.SetCamelizedStringEnum<DateEditorDataMode>("dataMode", value); }
        }

        /// <summary>
        /// Hides or shows input mask when editor gets focus. True: hide input mask, false: show all input mask with prompts when editor gets focus.
        /// </summary>
        public bool? HideMaskOnFocus
        {
            get { return this.GetBool("hideMaskOnFocus"); }
            set { this.SetBool("hideMaskOnFocus", value); }
        }

        /// <summary>
        /// Sets year for auto detection of 20th and 21st centuries.
        /// That option is used to automatically fill century when the user entered only 1 or 2 digits into the year field or when the date pattern contains only 1 or 2 year positions, e.g. "yy" or "y".
        /// If user entered value larger than value of this option, then 20th century is used, otherwise the 21st.
        /// </summary>
        public int? CenturyThreshold
        {
            get { return this.GetInt("centuryThreshold"); }
            set { this.SetInt("centuryThreshold", value); }
        }

        /// <summary>
        /// Enables/Disables serializing client date as UTC ISO 8061 string instead of using the local time and zone values.
        /// The option is only applied in "Date" <see cref="DataMode"/>.
        /// </summary>
        public bool? EnableUTCDates
        {
            get { return this.GetBool("enableUTCDates"); }
            set { this.SetBool("enableUTCDates", value); }
        }

        /// <summary>
        /// Sets time zone offset from UTC, in minutes. The client Date value is displayed with this offset instead of the local one.
        /// <para>Note:</para>
        /// This option is best used when the actual value is UTC so the outcome is consistent.
        /// Values with ambiguous time zone could map to unpredictable times depending on the user agent local zone.
        /// </summary>
        public double? DisplayTimeOffset
        {
            get { return this.GetDouble("displayTimeOffset"); }
            set { this.SetDouble("displayTimeOffset", value); }
        }

        /// <summary>
        /// Set ability to use last valid date when user entered invalid value.
        /// Value of true allows automatically use last valid date, when editor loses focus and user failed to enter a valid date.
        /// In case of value false, the entered date is considered invalid and null is used.
        /// </summary>
        public bool? UseLastGoodDate
        {
            get { return this.GetBool("useLastGoodDate"); }
            set { this.SetBool("useLastGoodDate", value); }
        }

        /// <summary>
        /// Sets difference between year in Gregorian calendar and displayed year.
        /// </summary>
        public int? YearShift
        {
            get { return this.GetInt("yearShift"); }
            set { this.SetInt("yearShift", value); }
        }

        /// <summary>
		/// Sets delta-value which is used to increment or decrement value in editor on spin events. If value is set to negative value an exception is thrown. 
		/// Non integer values are parsed to integer.
		/// </summary>
		public double SpinDelta
		{
			get { return this.GetValue<double>("spinDelta"); }
			set { this.SetValue<double>("spinDelta", value); }
		}

		/// <summary>
		/// Sets delta-values for each time period, which are used to increment or decrement the corresponding value in editor on spin events. If value is set to negative value an exception is thrown. 
		/// Non integer values are parsed to integer.
		/// </summary>
		public EditorSpinDelta SpinDeltaObject
		{
			get { return this.GetModel<EditorSpinDelta>("spinDelta"); }
			set { this.SetModel<EditorSpinDelta>("spinDelta", value); }
		}

        /// <summary>
        /// Sets ability to modify only 1 date field on spin events.
        /// Value false enables changes of other date fields when incremented or decremented date-field reaches its limits.
        /// Value true modifies only value of one field.
        /// </summary>
        public bool? LimitSpinToCurrentField
        {
            get { return this.GetBool("limitSpinToCurrentField"); }
            set { this.SetBool("limitSpinToCurrentField", value); }
        }


        /// <summary>
        /// The name of the widget this model will instantiate.
        /// </summary>
        public override string WidgetName
        {
            get { return "igDateEditor"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "DateEditor"; }
        }
        #endregion // Public Properties

        #region GetClientValue
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="request">Reference to HttpRequest</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public new static DateTime? GetClientValue(HttpRequest request, string name)
        {
            IQueryCollection names = request.Query;
            return StrToDate((names == null) ? new Microsoft.Extensions.Primitives.StringValues() : names[name]);
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="controller">Reference to controller</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public new static DateTime? GetClientValue(Controller controller, string name)
        {
            if (controller == null || controller.Request == null)
                return null;
            IQueryCollection names = controller.Request.Query;
            return StrToDate((names == null) ? new Microsoft.Extensions.Primitives.StringValues() : names[name]);
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public new static DateTime? GetClientValue(HtmlHelper helper, string name)
        {
            return StrToDate(TextEditorModel.StringFromClient(helper, name));
        }
        private static DateTime? StrToDate(string str)
        {
            if (str == null)
                return null;
            if (str.Length > 0 && str != "null")
            {
                DateTime convertedValue;
                if (ConvertUtils.TryChangeType(str, out convertedValue))
                    return convertedValue;
            }
            return null;
        }
        #endregion

        /// <summary>
        /// Serializes the object to JSON.
        /// </summary>
        /// <returns>A string of the objects representation in JSON format.</returns>
        public override string ToJson()
        {
            this.SetTimeOffset();
            return base.ToJson();
        }

        /// <summary>
        /// Optionally sets DisplayTimeOffset before serialization.
        /// <para>
        /// DisplayTimeOffset is only set if none is already provided. The offset value is extracted from the value or current time.
        /// </para>
        /// </summary>
        protected virtual void SetTimeOffset()
        {
            DateTimeOffset? offsetValue = null;
            TimeSpan offset = TimeSpan.MinValue;

            if (this.Value is DateTime)
            {
                DateTime value = (DateTime)this.Value;

                // D.P. 3rd Nov 2017 Bug 245288: Local/Unspecified are converted as local. However, Min/Max values can go out of range depending on local machine zone, avoid casting to DateTimeOffset
                offset = value.Kind == DateTimeKind.Utc ? DateTimeOffset.UtcNow.Offset : DateTimeOffset.Now.Offset;
            }
            else if (this.Value is DateTimeOffset)
            {
                offsetValue = (DateTimeOffset)this.Value;
                offset = offsetValue.Value.Offset;
            }
            else if (this.Value == null)
            {
                // Only provide current offset if there's no value (allow for custom string values)
                offset = DateTimeOffset.Now.Offset;
            }

            if (!this.Store.ContainsKey("displayTimeOffset") && offset > TimeSpan.MinValue)
            {
                this.DisplayTimeOffset = offset.TotalMinutes;
            }
        }

        /// <summary>
        /// Serializes an arbitrary object in json using the typed serialization methods.
        /// </summary>
        /// <remarks>
        /// Returns null for unrecognized object types.
        /// </remarks>
        /// <param name="o">The object which is to be serialized.</param>
        /// <returns>The result of the serialization.</returns>
        protected override string JsonFromObject(object o)
        {
            if (o is DateTimeOffset)
            {
                return "'" + ((DateTimeOffset)o).UtcDateTime.ToString("o") + "'";
            }
            return base.JsonFromObject(o);
        }

        /// <summary>
        /// Serializes a DateTime object into UTC ISO 8601 string.
        /// </summary>
        /// <param name="date">The DateTime which is to be serialized.</param>
        /// <returns>The result of the serialization.</returns>
        protected override string JsonFromDateTime(DateTime date)
        {
            return "'" + date.ToUniversalTime().ToString("o") + "'";
        }
    }
}