using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public class EditorSpinDelta : ModelBase
	{
		/// <summary>
		/// Defines spin delta for the year.
		/// </summary>
		public double? Year
		{
			get { return GetDouble("year"); }
			set { SetDouble("year", value); }
		}

		/// <summary>
		/// Defines spin delta for the month.
		/// </summary>
		public double? Month
		{
			get { return GetDouble("month"); }
			set { SetDouble("month", value); }
		}

		/// <summary>
		/// Defines spin delta for the day.
		/// </summary>
		public double? Day
		{
			get { return GetDouble("day"); }
			set { SetDouble("day", value); }
		}

		/// <summary>
		/// Defines spin delta for the hours.
		/// </summary>
		public double? Hours
		{
			get { return GetDouble("hours"); }
			set { SetDouble("hours", value); }
		}

		/// <summary>
		/// Defines spin delta for the minutes.
		/// </summary>
		public double? Minutes
		{
			get { return GetDouble("minutes"); }
			set { SetDouble("minutes", value); }
		}

		/// <summary>
		/// Defines spin delta for the seconds.
		/// </summary>
		public double? Seconds
		{
			get { return GetDouble("seconds"); }
			set { SetDouble("seconds", value); }
		}

		/// <summary>
		/// Defines spin delta for the milliseconds.
		/// </summary>
		public double? Milliseconds
		{
			get { return GetDouble("milliseconds"); }
			set { SetDouble("milliseconds", value); }
		}
	}
}