#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Data.Linq;
using System.Text;
using System.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ITreeGridModel
	/// <summary>
	/// Tree Grid Model Interface
	/// </summary>
	public interface ITreeGridModel : IGridModel
	{
		/// <summary>
		/// Property name of the array of child data in a hierarchical data source.
		/// </summary>
		string ChildDataKey { get; set; }
		/// <summary>
		/// Specifies the indentation (in pixels or percent) for a tree grid row. Nested indentation is achieved by calculating the level times the indentation value. Ex: '10px' or '5%'. Default is 30.
		/// </summary>
		string Indentation { get; set; }
		/// <summary>
		/// if initial indentation level is set then it is used to be calculated width of the data skip column(usually used when remote load on demand is enabled)
		/// </summary>
		int? InitialIndentationLevel { get; set; }
		/// <summary>
		/// Specifies if rows(that have child rows) will have an expander image that will allow end users to expand and collapse them. This option can be set only at initialization.
		/// </summary>
		bool? ShowExpansionIndicator { get; set; }
		/// <summary>
		/// Specifies whether or not to render the expansion indicator in its own column. Default is true.
		/// </summary>
		bool? RenderExpansionIndicatorColumn { get; set; }
		/// <summary>
		/// Specifies whether or not to render the expansion indicated in its own column. Default is true.
		/// </summary>
		object ForeignKeyRootValue { get; set; }
		/// <summary>
		/// a reference or name of a javascript function which changes first data cell - renders indentation according to databound level
		/// </summary>
		string RenderFirstDataCellFunction { get; set; }
		/// <summary>
		/// Reference or name of a JavaScript function responsible for rendering the expansion indicator. This function is called ONLY if renderExpansionIndicatorColumn is set to true.
		/// </summary>
		string RenderExpansionCellFunction { get; set; }

		/// <summary>
		/// collapse tooltip text
		/// </summary>
		string CollapseTooltipText { get; set; }

		/// <summary>
		/// expand tooltip text
		/// </summary>
		string ExpandTooltipText { get; set; }

		/// <summary>
		/// Specifies to the tree grid if data is loaded on demand from a remote server. Default is false.
		/// </summary>
		bool? EnableRemoteLoadOnDemand { get; set; }
		/// <summary>
		/// Gets or sets specific for the TreeGrid dataSource settings.
		/// </summary>
		/// <value>
		/// The data source settings.
		/// </value>
		TreeGridDataSourceSettings DataSourceSettings { get; set; }
		/// <summary>
		/// rebinds the grid 
		/// </summary>
		new void DataBind();
	}
	#endregion // ITreeGridModel
}
