using System;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// A class containing extensions for strings
	/// </summary>
	internal static class DateExtensions
	{
		internal static double CalculateOffsetWithDaylightSavings(DateTime dt)
		{
			if (dt.Kind == DateTimeKind.Local)
			{
				return TimeZoneInfo.Local.GetUtcOffset(dt).TotalMilliseconds;
			}
			return 0;
		}

		internal static double CalculateOffsetWithDaylightSavings(DateTimeOffset dt)
		{
			return dt.Offset.TotalMilliseconds;
		}
	}
}