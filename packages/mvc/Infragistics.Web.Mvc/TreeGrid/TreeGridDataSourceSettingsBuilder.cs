#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region TreeGridDataSourceSettingsBuilder
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the TreeGridDataSourceSettings collection in the MVC View
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class TreeGridDataSourceSettingsBuilder<T> : TreeGridDataSourceSettings where T : class
	{
		#region Members
		private TreeGridDataSourceSettings settings = new TreeGridDataSourceSettings();
		#endregion

		#region Settings
		/// <summary>
		/// rest settings
		/// </summary>
		public TreeGridDataSourceSettings Settings
		{
			get
			{
				return this.settings;
			}
		}
		#endregion // Settings

		#region  Chained Methods
		/// <summary>
		/// returns an object of TreeGridDataSourceSettingsWrapper which can be chained
		/// </summary>
		/// <returns></returns>
		public TreeGridDataSourceSettingsWrapper DataSourceSettings()
		{
			var dataSourceSettingsWrapper = new TreeGridDataSourceSettingsWrapper();
			settings = dataSourceSettingsWrapper.TreeGridDataSourceSettings;
			return dataSourceSettingsWrapper;
		}
		#endregion
	}
	#endregion //TreeGridDataSourceSettingsBuilder
}