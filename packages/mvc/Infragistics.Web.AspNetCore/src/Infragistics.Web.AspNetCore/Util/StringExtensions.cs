using System;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// A class containing extensions for strings
	/// </summary>
	public static class StringExtensions
	{
		#region Replace first / last match only
		/// <summary>
		/// string utility methods.
		/// </summary>
		/// <param name="source">The source string to find and replace in</param>
		/// <param name="find">The string to find</param>
		/// <param name="replace">The string to use as the replacement</param>
		/// <returns></returns>
		public static string ReplaceFirst(string source, string find, string replace)
		{
			int pos = source.IndexOf(find);
			string result = source.Remove(pos, find.Length).Insert(pos, replace);
			return result;
		}
		/// <summary>
		/// helper string utility methods
		/// </summary>
		/// <param name="source">The source string to find and replace in</param>
		/// <param name="find"></param>
		/// <param name="replace">The string to use as the replacement</param>
		/// <returns></returns>
		public static string ReplaceLast(string source, string find, string replace)
		{
			int pos = source.LastIndexOf(find);
			string result = source.Remove(pos, find.Length).Insert(pos, replace);
			return result;
		}
		#endregion
	}
}