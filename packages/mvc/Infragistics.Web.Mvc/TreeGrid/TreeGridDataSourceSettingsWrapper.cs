using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around TreeGridDataSourceSettings, allows for chained calls and fluent syntax
	/// </summary>
	public class TreeGridDataSourceSettingsWrapper
	{
		#region Members
		private TreeGridDataSourceSettings s = new TreeGridDataSourceSettings();
		#endregion // Members		
		/// <summary>
		/// Gets the tree grid data source settings.
		/// </summary>
		/// <value>
		/// The tree grid data source settings.
		/// </value>
		public TreeGridDataSourceSettings TreeGridDataSourceSettings
		{
			get 
			{
				return this.s;
			}
		}
		#region Wrapped methods
		/// <summary>
		/// The name of the property that keeps track of the expansion state of a data item.
		/// </summary>
		/// <param name="propertyExpanded">The property expanded.</param>
		/// <returns></returns>
		public TreeGridDataSourceSettingsWrapper PropertyExpanded(string propertyExpanded)
		{
			this.s.PropertyExpanded = propertyExpanded;
			return this;
		}
		/// <summary>
		/// The name of the property that keeps track of the level in the hierarchy.
		/// </summary>
		/// <param name="propertyDataLevel">The property data level.</param>
		/// <returns></returns>
		public TreeGridDataSourceSettingsWrapper PropertyDataLevel(string propertyDataLevel)
		{
			this.s.PropertyDataLevel = propertyDataLevel;
			return this;
		}
		/// <summary>
		/// if set to TRUE it is expected that the source of data is normalized and transformed(has set dataLevel and expansion state). The source of data is used as flatDataView. Usually used when the paging is remote and paging mode is allLevels, or features are remote(and the processing of the returned result should be made on the server)
		/// </summary>
		/// <param name="initialFlatDataView">if set to <c>true</c> [initial flat data view].</param>
		/// <returns></returns>
		public TreeGridDataSourceSettingsWrapper InitialFlatDataView(bool initialFlatDataView)
		{
			this.s.InitialFlatDataView = initialFlatDataView;
			return this;
		}
		#endregion
	}
}