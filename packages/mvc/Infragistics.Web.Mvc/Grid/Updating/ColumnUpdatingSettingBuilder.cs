#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the ColumnUpdatingSetting collection in the MVC View
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class ColumnUpdatingSettingBuilder<T> : ICollection<ColumnUpdatingSetting> where T : class
	{
		#region Members
		private List<ColumnUpdatingSetting> settings = new List<ColumnUpdatingSetting>();
		#endregion

		#region Settings
		/// <summary>
		/// list of custom column settings
		/// </summary>
		public List<ColumnUpdatingSetting> Settings
		{
			get
			{
				return this.settings;
			}
		}
		#endregion // Settings

		#region  Chained Methods
		/// <summary>
		/// returns an object of ColumnUpdatingSettingWrapper which can be chained
		/// </summary>
		/// <returns></returns>
		public ColumnUpdatingSettingWrapper ColumnSetting()
		{
			var columnUpdatingSettingWrapper = new ColumnUpdatingSettingWrapper();
			settings.Add(columnUpdatingSettingWrapper.Setting);
			return columnUpdatingSettingWrapper;
		}
		#endregion

		#region overrides
		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		public IEnumerator<ColumnUpdatingSetting> GetEnumerator()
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
		void ICollection<ColumnUpdatingSetting>.Add(ColumnUpdatingSetting s)
		{
			settings.Add(s);
		}

		/// <summary>
		/// 
		/// </summary>
		void ICollection<ColumnUpdatingSetting>.Clear()
		{
			settings.Clear();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<ColumnUpdatingSetting>.Remove(ColumnUpdatingSetting s)
		{
			return settings.Remove(s);
		}

		/// <summary>
		/// 
		/// </summary>
		bool ICollection<ColumnUpdatingSetting>.IsReadOnly
		{
			get
			{

				return false;

			}
		}

		/// <summary>
		/// 
		/// </summary>
		int ICollection<ColumnUpdatingSetting>.Count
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
		bool ICollection<ColumnUpdatingSetting>.Contains(ColumnUpdatingSetting s)
		{
			return settings.Contains(s);
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="array"></param>
		/// <param name="arrayIndex"></param>
		void ICollection<ColumnUpdatingSetting>.CopyTo(ColumnUpdatingSetting[] array, int arrayIndex)
		{
			settings.CopyTo(array, arrayIndex);
		}
		#endregion //overrides
	}
}