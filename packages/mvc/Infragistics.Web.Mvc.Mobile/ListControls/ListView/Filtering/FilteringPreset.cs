#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region FilteringPreset
    /// <summary>
    /// class describing a filtering preset object
    /// </summary>
    public class FilteringPreset : Preset
    {
        #region Constructor
        /// <summary>
        /// Constructor
        /// </summary>
		public FilteringPreset()
			: base()
        {
        }
        #endregion // Constructor

        #region Properties

		#region FilteredFields
		/// <summary>
		/// A list of the filtered fields for this preset
		/// </summary>
		public List<ListViewFilteredField> FilteredFields
		{
			get { return GetIEnumerable<List<ListViewFilteredField>>("filteredFields"); }
			set { SetIEnumerable("filteredFields", value); }
		}
		#endregion // FilteredFields

		#endregion // Properties
	}
    #endregion // FilteringPreset
}