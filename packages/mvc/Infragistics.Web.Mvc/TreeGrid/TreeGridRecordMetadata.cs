using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	public class TreeGridMetadata
	{
		public string MatchFiltering { get; set; }
		public string DataLevel { get; set; }
		public string ExpansionState { get; set; }
		public TreeGridMetadata()
		{
			this.MatchFilteringPropertyName = "__matchFiltering";
			this.DataLevelPropertyName = "__ig_options.dataLevel";
			this.ExpansionStatePropertyName = "__ig_options.expanded";
		}
	}
	/// <summary>
	/// Class that holds metadata information for the tree grid record like - data level, match filtering, expansion state, etc. 
	/// </summary>
	public class TreeGridRecordMetadata
	{
		/// <summary>
		/// Initializes a new instance of the <see cref="TreeGridRecordMetadata"/> class and sets default values
		/// </summary>
		public TreeGridRecordMetadata()
		{
			this.Visible = true;
			this.HasChildren = false;
		}
		// property names
		public bool HasChildren{ get; set; }
		public int? DataLevel { get; set; }
		public bool? ExpansionState { get; set; }
		public bool? MatchFilter { get; set; }
		public bool Visible { get; set; }
	}
}