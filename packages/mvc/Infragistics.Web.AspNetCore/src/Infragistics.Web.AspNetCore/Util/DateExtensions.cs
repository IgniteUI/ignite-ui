using System;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// A class containing extensions for strings
	/// </summary>
	public static class DateExtensions
	{
		public static double CalculateOffsetWithDaylightSavings(DateTime dt)
		{
			if (dt.Kind == DateTimeKind.Local)
			{
				return TimeZoneInfo.Local.GetUtcOffset(dt).TotalMilliseconds;
			}
			return 0;
		}

		public static double CalculateOffsetWithDaylightSavings(DateTimeOffset dt)
		{
			return dt.Offset.TotalMilliseconds;
		}
	}
}