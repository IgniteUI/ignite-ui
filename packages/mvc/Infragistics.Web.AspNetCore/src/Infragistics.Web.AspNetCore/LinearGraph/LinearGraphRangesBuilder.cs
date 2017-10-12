using System.Collections.Generic;
using System.Linq;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	 /// <summary>
    /// Provides a fluent interface for adding various ranges to a bullet graph.
    /// </summary>
    /// <typeparam name="T"></typeparam>
	public class LinearGraphRangesBuilder<T>
		where T : class
	{
		private List<LinearGraphRangeModel> _ranges = new List<LinearGraphRangeModel>();

		/// <summary>
		/// Gets the range that have been collected to add to bullet graph.
		/// </summary>
		public List<LinearGraphRangeModel> Ranges
		{
			get
			{
				return _ranges;
			}
		}

		private TBulletGraphRange WithType<TBulletGraphRange, J>(string name)
			where TBulletGraphRange : LinearGraphRange<J>, new()
			where J: class
		{
			var range = new TBulletGraphRange();
			_ranges.Add(range.Model);
			range.Model.Name = name;
			return range;
		}

		/// <summary>
		/// Creates a range to add to the bullet graph.
		/// </summary>
		/// <typeparam name="J"></typeparam>
		/// <param name="name">The unique name to associate with the range.</param>
		/// <returns>A wrapper to fluently build the ranges.</returns>
		public LinearGraphRange<J> Range<J>(string name)
			where J : class
		{
			var ret = WithType<LinearGraphRange<J>, J>(name);
			
			return ret;
		}

        /// <summary>
        /// Creates a range to add to the bullet graph.
        /// </summary>
        /// <param name="name">The unique name to associate with the range.</param>
        /// <returns>A wrapper to fluently build the ranges.</returns>
        public LinearGraphRange<object> Range(string name)
        {
            var ret = WithType<LinearGraphRange<object>, object>(name);

            return ret;
        }
	}
}