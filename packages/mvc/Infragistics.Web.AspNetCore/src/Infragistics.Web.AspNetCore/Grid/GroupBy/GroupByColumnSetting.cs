#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
	#region GroupByColumnSetting
	/// <summary>
	/// 
	/// </summary>
	public class GroupByColumnSetting : ColumnSetting
	{
		#region Constructor
		/// <summary>
		/// constructor
		/// </summary>
		public GroupByColumnSetting() : base()
		{

		}
		#endregion

		#region Properties

		#region IsGroupBy
		/// <summary>
		/// gets / sets if a column will participate in grouping
		/// </summary>
		public bool? IsGroupBy
		{
			get { return GetBool("isGroupBy"); }
			set { SetBool("isGroupBy", value); }
		}
		#endregion // IsGroupBy

		#region AllowGrouping
		/// <summary>
		/// allow grouping for the specified column
		/// </summary>
		public bool? AllowGrouping
		{
			get { return GetBool("allowGrouping"); }
			set { SetBool("allowGrouping", value); }
		}
		#endregion // AllowGrouping

		#region CompareFunc
		/// <summary>
		/// The name of the function as a string located in the global window object - used for custom comparison.
		/// The function accepts the following arguments:
		/// val1 - the first value to compare
		/// val2 - the second value to compare
		/// recordsData (optional) - an object having three properties: fieldName - the name of the sorted field; record1 - first record to compare; record2 - second record to compare
		/// The function returns the following numeric value:
		/// 0 - indicating that values are equal
		/// 1 - indicating that val1 &gt; val2
		/// -1 - indicating that val1 &lt; val2
		/// </summary>
		public string CompareFunc
		{
			get { return GetString("compareFunc"); }
			set { SetString("compareFunc", value); }
		}
		#endregion // CompareFunc

		#region GroupComparerFunction
		/// <summary>
		/// group comparer function 
		/// </summary>
		public string GroupComparerFunction
		{
			get { return GetString("groupComparerFunction"); }
			set { SetString("groupComparerFunction", value); }
		}
		#endregion // GroupComparerFunction

		#region GroupLabelFormatter
		/// <summary>
		/// Reference to a function which will be used for formatting the cell values. The function should accept a value from the grouped column and return the new formatted value in the label of the row
		/// </summary>
		public string GroupLabelFormatter
		{
			get { return GetString("groupLabelFormatter"); }
			set { SetString("groupLabelFormatter", value); }
		}
		#endregion

		#region Dir
		/// <summary>
		/// sort order - asc or desc
		/// </summary>
		public string Dir
		{
			get { return GetString("dir"); }
			set { SetString("dir", value); }
		}
		#endregion

		#region Summaries
		/// <summary>
		/// list of groupBy summaries 
		/// </summary>
		public List<GroupBySummary> Summaries
		{
			get { return GetIEnumerable<List<GroupBySummary>>("summaries"); }
			set { SetIEnumerable("summaries", value); }
		}
		#endregion //Summaries

		#region GroupSummaries
		/// <summary>
		/// List of groupBy group summaries per data island
		/// </summary>
		public GroupByGroupSummaries GroupSummaries
		{
			get
			{
				var gs = new GroupByGroupSummaries();
				if (ValidValueType<bool?>("groupSummaries"))
				{
                    gs.enable = GetBool("groupSummaries");
				}
				else if (ValidValueType<List<GroupByGroupSummary>>("groupSummaries"))
				{
                    gs.summaries = GetIEnumerable<List<GroupByGroupSummary>>("groupSummaries");
				}
				return gs;
			}
			set
			{
				if (value.enable == null)
				{
					SetIEnumerable<List<GroupByGroupSummary>>("groupSummaries", value.summaries);
				}
				else
				{
					SetBool("groupSummaries", value.enable);
				}
			}
		}
		#endregion //GroupSummaries
		#endregion
	}
	#endregion
}