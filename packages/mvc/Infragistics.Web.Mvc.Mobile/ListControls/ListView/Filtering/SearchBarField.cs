#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region SearchBarField
    /// <summary>
    /// class describing a filtering search bar field object
    /// </summary>
    public class SearchBarField : Preset
    {
        #region Constructor
        /// <summary>
        /// Constructor
        /// </summary>
		public SearchBarField()
			: base()
        {
        }
        #endregion // Constructor

        #region Properties

		/// <summary>
		/// The field to scope the keyword search by
		/// </summary>
		public string FieldName
		{
			get { return GetString("fieldName"); }
			set { SetString("fieldName", value); }
		}

        /// <summary>
        /// Predefined (initial) filtering condition for the column. Default is auto. Filtering conditions are:
        /// contains
        /// startsWith
        /// endsWith
        /// doesNotContain
        /// equals
        /// doesNotEqual
        /// greaterThan
        /// lessThan
        /// greaterThanOrEqualTo
        /// lessThanOrEqualTo
        /// null
        /// notNull
        /// empty
        /// notEmpty
        /// today, yesterday, on, notOn, thisMonth, lastMonth, nextMonth, thisYear, lastYear, nextYear
        /// </summary>
        public string FilterCondition 
        {
            get { return GetString("condition"); }
            set { SetString("condition", value); }
        }
		#endregion // Properties
	}
    #endregion // SearchBarField
}