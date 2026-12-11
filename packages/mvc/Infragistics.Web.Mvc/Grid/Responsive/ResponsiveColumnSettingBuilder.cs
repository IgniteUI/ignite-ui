#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ResponsiveColumnSettingBuilder
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the ResponsiveColumnSetting collection in the MVC View
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class ResponsiveColumnSettingBuilder<T> : ICollection<ResponsiveColumnSetting> where T : class
	{
		#region Members
		private List<ResponsiveColumnSetting> settings = new List<ResponsiveColumnSetting>();
		#endregion

		#region Settings
		/// <summary>
		/// list of custom column settings
		/// </summary>
		public List<ResponsiveColumnSetting> Settings
		{
			get
			{
				return this.settings;
			}
		}
		#endregion // Settings

		#region  Chained Methods
		/// <summary>
		/// returns an object of ResponsiveColumnSettingWrapper which can be chained
		/// </summary>
		/// <returns></returns>
		public ResponsiveColumnSettingWrapper ColumnSetting()
		{
			var columnSortingSettingWrapper = new ResponsiveColumnSettingWrapper();
			settings.Add(columnSortingSettingWrapper.Setting);
			return columnSortingSettingWrapper;
		}
		#endregion

		#region overrides
		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		public IEnumerator<ResponsiveColumnSetting> GetEnumerator()
		{
			return settings.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		IEnumerator IEnumerable.GetEnumerator()
		{
			return settings.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		void ICollection<ResponsiveColumnSetting>.Add(ResponsiveColumnSetting s)
		{
			settings.Add(s);
		}

		/// <summary>
		/// 
		/// </summary>
		void ICollection<ResponsiveColumnSetting>.Clear()
		{
			settings.Clear();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<ResponsiveColumnSetting>.Remove(ResponsiveColumnSetting s)
		{
			return settings.Remove(s);
		}

		/// <summary>
		/// 
		/// </summary>
		bool ICollection<ResponsiveColumnSetting>.IsReadOnly
		{
			get
			{

				return false;

			}
		}

		/// <summary>
		/// 
		/// </summary>
		int ICollection<ResponsiveColumnSetting>.Count
		{
			get
			{
				return settings.Count;
			}
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<ResponsiveColumnSetting>.Contains(ResponsiveColumnSetting s)
		{
			return settings.Contains(s);
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="array"></param>
		/// <param name="arrayIndex"></param>
		void ICollection<ResponsiveColumnSetting>.CopyTo(ResponsiveColumnSetting[] array, int arrayIndex)
		{
			settings.CopyTo(array, arrayIndex);
		}
		#endregion //overrides
	}
	#endregion //ColumnSortingSettingBuilder
}