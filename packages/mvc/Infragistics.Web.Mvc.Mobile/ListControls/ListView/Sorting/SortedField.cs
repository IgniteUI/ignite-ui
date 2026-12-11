#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region ListViewSortedField
	/// <summary>
    /// class that describes a sorted field applied on a specific field
    /// </summary>
	public class ListViewSortedField : ListViewDataExpression
    {
        #region Public Properties
		
		/// <summary>
		/// The direction to sort the field in
		/// </summary>
		public SortMode Direction
		{
			get { return GetString("direction") == null ? SortMode.None : GetString("direction") == "asc" ? SortMode.Ascending : SortMode.Descending; }
			set
			{
				if (value == SortMode.None)
					SetString("direction", null);
				else
					SetString("direction", value == SortMode.Ascending ? "asc" : "desc");
			}
		}

        #endregion // Public properties
    }
    #endregion // SortedField
}