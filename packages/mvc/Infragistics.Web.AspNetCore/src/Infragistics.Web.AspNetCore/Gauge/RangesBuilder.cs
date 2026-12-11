using System.Collections.Generic;
using System.Linq;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	 /// <summary>
    /// Provides a fluent interface for adding various ranges to a gauge.
    /// </summary>
    /// <typeparam name="T"></typeparam>
	public class RangesBuilder<T>
		where T : class
	{
		private List<RangeModel> _ranges = new List<RangeModel>();

		/// <summary>
		/// Gets the range that have been collected to add to gauge.
		/// </summary>
		public List<RangeModel> Ranges
		{
			get
			{
				return _ranges;
			}
		}

		private TRange WithType<TRange, J>(string name)
			where TRange : Range<J>, new()
			where J: class
		{
			var range = new TRange();
			_ranges.Add(range.Model);
			range.Model.Name = name;
			return range;
		}

		/// <summary>
		/// Creates a range to add to the gauge.
		/// </summary>
		/// <typeparam name="J"></typeparam>
		/// <param name="name">The unique name to associate with the range.</param>
		/// <returns>A wrapper to fluently build the ranges.</returns>
		public Range<J> Range<J>(string name)
			where J : class
		{
			var ret = WithType<Range<J>, J>(name);
			
			return ret;
		}

        /// <summary>
        /// Creates a range to add to the gauge.
        /// </summary>
        /// <param name="name">The unique name to associate with the range.</param>
        /// <returns>A wrapper to fluently build the ranges.</returns>
        public Range<object> Range(string name)
        {
            var ret = WithType<Range<object>, object>(name);

            return ret;
        }
	}
}