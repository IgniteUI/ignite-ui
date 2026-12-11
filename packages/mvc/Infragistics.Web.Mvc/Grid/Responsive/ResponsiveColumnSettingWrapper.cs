#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
	#region ResponsiveColumnSettingWrapper
	/// <summary>
	/// <see cref="ResponsiveColumnSetting"/>
	/// </summary>
	public class ResponsiveColumnSettingWrapper
	{
		#region Members
		private ResponsiveColumnSetting s = new ResponsiveColumnSetting();
		#endregion // Members

		#region Setting
		/// <summary>
		/// returns the wrapped ResponsiveColumnSetting object
		/// </summary>
		public ResponsiveColumnSetting Setting
		{
			get
			{
				return s;
			}
		}
		#endregion // Setting

		#region Wrapped methods
		/// <summary>
		/// <see cref="ResponsiveColumnSetting.Classes"/>
		/// </summary>
		/// <param name="classes"></param>
		/// <returns></returns>
		public ResponsiveColumnSettingWrapper Classes(string classes)
		{
			this.s.Classes = classes;
			return this;
		}
		/// <summary>
		/// <see cref="ResponsiveColumnSetting.Configuration"/>
		/// </summary>
		/// <param name="conf"></param>
		/// <returns></returns>
		public ResponsiveColumnSettingWrapper Configuration(Action<ResponsiveSettingWrapper> conf)
		{
			var c = new ResponsiveSettingWrapper();
			conf(c);
			this.s.Configuration = c.ResponsiveSetting;
			return this;
		}
		/// <summary>
		/// <see cref="ColumnSetting.ColumnKey"/>
		/// </summary>
		/// <param name="key"></param>
		/// <returns></returns>
		public ResponsiveColumnSettingWrapper ColumnKey(string key)
		{
			this.s.ColumnKey = key;
			return this;
		}
		/// <summary>
		/// <see cref="ColumnSetting.ColumnIndex"/>
		/// </summary>
		/// <param name="index"></param>
		/// <returns></returns>
		public ResponsiveColumnSettingWrapper ColumnIndex(int index)
		{
			this.s.ColumnIndex = index;
			return this;
		}
		#endregion // wrapped methods
	}
	#endregion //ResponsiveColumnSettingWrapper
}