using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
	/// 
	/// </summary>
    public class TimePickerItemsDelta : ModelBase
    {
        /// <summary>
		/// Defines spin delta for the hours.
		/// </summary>
		public int? Hours
        {
            get { return GetInt("hours"); }
            set { SetInt("hours", value); }
        }

        /// <summary>
        /// Defines spin delta for the minutes.
        /// </summary>
        public int? Minutes
        {
            get { return GetInt("minutes"); }
            set { SetInt("minutes", value); }
        }
    }
}