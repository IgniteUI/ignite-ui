using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Stores configuration information for a PieChartBase.
    /// </summary>
#if MOBILE
	public partial class PieChartBaseModel : MobileModelBase
#else
    public partial class PieChartBaseModel : ModelBase
#endif
    {

#if MOBILE
		private string _selector;
		/// <summary>
		/// Returns the selector to find igPieCharts widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='igpiechart')";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}
		/// <summary>
		/// Returns the name of the id that will be used for this Type of model
		/// </summary>
		public override string IdName
		{
			get
			{
				return "pieChart";
			}
		}
#endif
        ///<summary>
        ///the chart brushes
        ///</summary>
        public List<string> Brushes
        {
            get { return GetIEnumerable<List<string>>("brushes"); }
            set { SetIEnumerable<List<string>>("brushes", value); }
        }

        ///<summary>
        ///the chart outlines
        ///</summary>
        public List<string> Outlines
        {
            get { return GetIEnumerable<List<string>>("outlines"); }
            set { SetIEnumerable<List<string>>("outlines", value); }
        }
    }
}