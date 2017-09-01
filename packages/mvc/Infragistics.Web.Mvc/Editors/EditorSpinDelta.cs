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
		public int? Year
		{
			get { return GetInt("year"); }
			set { SetInt("year", value); }
		}

		/// <summary>
		/// Defines spin delta for the month.
		/// </summary>
		public int? Month
		{
			get { return GetInt("month"); }
			set { SetInt("month", value); }
		}

		/// <summary>
		/// Defines spin delta for the day.
		/// </summary>
		public int? Day
		{
			get { return GetInt("day"); }
			set { SetInt("day", value); }
		}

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

		/// <summary>
		/// Defines spin delta for the seconds.
		/// </summary>
		public int? Seconds
		{
			get { return GetInt("seconds"); }
			set { SetInt("seconds", value); }
		}

		/// <summary>
		/// Defines spin delta for the milliseconds.
		/// </summary>
		public int? Milliseconds
		{
			get { return GetInt("milliseconds"); }
			set { SetInt("milliseconds", value); }
		}
	}
}