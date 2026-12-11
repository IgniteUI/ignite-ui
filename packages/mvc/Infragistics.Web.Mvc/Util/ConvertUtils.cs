using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	internal class ConvertUtils
	{
		internal static bool TryChangeType<TOutput>(object value, out TOutput output)
		{
			try
			{
				output = (TOutput)Convert.ChangeType(value, typeof(TOutput));
				return true;
			}
			catch
			{
				output = default(TOutput);
				return false;
			}
		}
	}
}