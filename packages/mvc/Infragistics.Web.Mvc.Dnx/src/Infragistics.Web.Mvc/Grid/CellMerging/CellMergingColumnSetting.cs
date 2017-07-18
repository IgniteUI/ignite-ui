#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region CellMergingColumnSetting
	/// <summary>
	/// custom settings per column (igGrid Column Merging)
	/// </summary>
	public class CellMergingColumnSetting : ColumnSetting
	{
		#region Constructor
		/// <summary>
		/// default constructor
		/// </summary>
		public CellMergingColumnSetting() : base()
		{

		}
		#endregion //Constructor

		#region Properties
		/// <summary>
		/// Defines when merging should be applied for this specific column.
		/// </summary>
		public CellMergingMergeOn? MergeOn
		{
			get
			{
				return GetString("mergeOn") == null ?
				null : (CellMergingMergeOn?)Enum.Parse(typeof(CellMergingMergeOn), GetString("mergeOn"), true);
			}
			set
			{
				SetString("mergeOn", value == null ? null : value.ToString().ToLower());
			}
		}
		#endregion // Properties
	}
	#endregion //CellMergingColumnSetting
}