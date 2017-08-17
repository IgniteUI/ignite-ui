#region
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
	#region GridCellMerging
	/// <summary>
	/// class defining grid cellmerging options
	/// </summary>
	public class GridCellMerging : GridInheritableFeature
	{
		#region Constructor
		/// <summary>
		/// initialization with default values for GridCellMerging 
		/// </summary>
		public GridCellMerging()
		{
			SetString("name", "CellMerging");
		}
		#endregion // Constructor

		#region Name
		/// <summary>
		/// Feature name
		/// </summary>
		public override string Name
		{
			get
			{
				return GetString("name");
			}
		}
		#endregion

		#region Public Properties
		/// <summary>
		/// Defines the type of merging.
		/// </summary>
		public CellMergingMergeType? MergeType
		{
			get
			{
				return GetString("mergeType") == null ?
				null : (CellMergingMergeType?)Enum.Parse(typeof(CellMergingMergeType), GetString("mergeType"), true);
			}
			set
			{
				SetString("mergeType", value == null ? null : value.ToString().ToLower());
			}
		}

		/// <summary>
		/// Defines when merging should be applied.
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

		/// <summary>
		/// Specifies predefined rules merging is based on.
		/// </summary>
		public CellMergingMergeStrategy? MergeStrategy
		{
			get
			{
				CellMergingMergeStrategy result;
				if (Enum.TryParse<CellMergingMergeStrategy>(GetString("mergeStrategy"), out result))
				{
					return result;
				}
				return null;
			}
			set
			{
				SetString("mergeStrategy", value == null ? null : value.ToString().ToLower());
			}
		}

		/// <summary>
		/// Gets or sets the name of a custom function merging should be based on.
		/// </summary>
		public string MergeStrategyFunction
		{
			get { return GetString("mergeStrategy"); }
			set { SetString("mergeStrategy", value); }
		}

		/// <summary>
		/// list of column settings 
		/// </summary>
		[HtmlAttributeNotBound]
		public List<CellMergingColumnSetting> ColumnSettings
		{
			get { return GetIEnumerable<List<CellMergingColumnSetting>>("columnSettings"); }
			set { SetIEnumerable("columnSettings", value); }
		}
		#endregion // Public Properties

		#region TransformDataSource
		/// <summary>
		/// cellmerging don't do changes on the data source 
		/// </summary>
		/// <param name="queryString"></param>
		/// <param name="grid"></param>
		/// <param name="queryable"></param>
		public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            // N/A
            queryable = grid.DataSource as IQueryable;
        }
        #endregion // TransformDataSource
	}
	#endregion //GridCellMerging
}