#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region ListViewFilteredField
	/// <summary>
    /// class that describes a filtering expression applied on a specific field
    /// </summary>
	public class ListViewFilteredField : ListViewDataExpression
    {
        #region Public Properties
		/// <summary>
		/// Sorting / filtering / etc.  boolean logic - AND or OR. Default is AND
		/// </summary>
		public string Logic
		{
			get { return GetString("logic"); }
			set { SetString("logic", value); }
		}
        /// <summary>
        /// Filtering experssion value (can be date, string, number, or Boolean). This is what the end user inputs, or what has been preconfigured for the field
        /// </summary>
        public object SearchValue 
        {
            get { return GetValue<object>("searchValue"); }
			set { SetValue<object>("searchValue", value); }
        }
        /// <summary>
        /// filtering condition (StartsWith, EndsWith, etc.) 
        /// </summary>
        public string Condition 
        {
            get { return GetString("condition"); }
            set { SetString("condition", value); }
        }

        #endregion // Public properties

		#region Methods
		/// <summary>
		/// Serializes the internal model store into html attributes.
		/// </summary>
		/// <param name="key">The key to store a non top level in the dictionary</param>
		/// <param name="store">The model store.</param>
		/// <returns>The result of the serialization.</returns>
		protected override IDictionary<string, object> HtmlFromModelStore(string key, IDictionary<string, object> store)
		{
			/* DAY 7/11/12 116910- Allow string to be passed to search value and still work */
			FixSearchValue();
			return base.HtmlFromModelStore(key, store);
		}

		/// <summary>
		/// This fixes string values into appropriate numbers or dates
		/// </summary>
		internal void FixSearchValue()
		{
			if (this.SearchValue == null || this.SearchValue.GetType() != typeof(string) || this.Condition == null)
				return;
			if (IsNumberCondition())
			{
				double result;
				if (double.TryParse(this.SearchValue.ToString(), out result))
					this.SearchValue = result;
			}
			else if (IsDateTimeCondition() && this.SearchValue.GetType() != typeof(DateTime))
			{
				DateTime result;
				if (DateTime.TryParse(this.SearchValue.ToString(), out result))
					this.SearchValue = result;
			}
		}

		private bool IsNumberCondition()
		{
			string condition = this.Condition.ToLower();
			return condition == "lessthan" || condition == "greaterthan" || condition == "lessthanorequalto" || condition == "greaterthanorequalto";
		}
		private bool IsDateTimeCondition()
		{
			string condition = this.Condition.ToLower();
			return condition == "on" || condition == "noton" || condition == "today" || condition == "yesterday" || condition == "after" || condition == "before" || condition.Contains("year") || condition.Contains("month");
		}
		#endregion
	}
	#endregion // ListViewFilteredField
}