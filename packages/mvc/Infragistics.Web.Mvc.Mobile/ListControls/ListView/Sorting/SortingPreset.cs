#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region SortingPreset
    /// <summary>
    /// Preset for the sorting feature
    /// </summary>
    public class SortingPreset : Preset
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
		public SortingPreset()
			: base()
        {
        }
        #endregion //Constructor

        #region Properties

		#region ShowGrouping
		/// <summary>
		/// Whether the first sorted field will have groups inserted into the list
		/// </summary>
		public bool? ShowGrouping
		{
			get { return GetBool("showGrouping"); }
			set { SetBool("showGrouping", value); }
		}
		#endregion

		#region GroupComparerFunction
		/// <summary>
		/// Specifies a custom group by function, which accepts the first and the second value to compare and returns bool if they are in the same group
		/// </summary>
		public string GroupComparerFunction
		{
			get { return GetString("groupComparerFunction"); }
			set { SetString("groupComparerFunction", value); }
		}
		#endregion // GroupComparerFunction

		#region CustomNameFunction
		/// <summary>
		/// Specifies a custom group name function which returns the group name that should be displayed
		/// </summary>
		public string GroupNameFunction
		{
			get { return GetString("groupNameFunction"); }
			set { SetString("groupNameFunction", value); }
		}
		#endregion // CustomNameFunction

		#region SortedFields
		/// <summary>
		/// A list of the sorted fields for this preset
		/// </summary>
		public List<ListViewSortedField> SortedFields
		{
			get { return GetIEnumerable<List<ListViewSortedField>>("sortedFields"); }
			set { SetIEnumerable("sortedFields", value); }
		}
		#endregion // SortedFields

		#endregion // Properties
	}
    #endregion //SortingPreset
}