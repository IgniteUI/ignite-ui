#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
	#region CellMergingColumnSettingWrapper
	/// <summary>
	/// class used to wrap the CellMergingColumnSetting, so that methods with the same names as props can be exposed
	/// and we can configure the MVC igGrid via Lambda expressions in the View
	/// </summary>
	public class CellMergingColumnSettingWrapper
	{
		#region Members
		private CellMergingColumnSetting s = new CellMergingColumnSetting();
		#endregion // Members

		#region Setting
		/// <summary>
		/// returns the wrapped CellMergingColumnSetting object
		/// </summary>
		public CellMergingColumnSetting Setting
		{
			get
			{
				return s;
			}
		}
		#endregion // Setting

		#region Wrapped methods
		/// <summary>
		/// <see cref="CellMergingColumnSetting.MergeOn"/>
		/// </summary>
		/// <param name="mergeOn"></param>
		/// <returns></returns>
		public CellMergingColumnSettingWrapper MergeOn(CellMergingMergeOn? mergeOn)
		{
			this.s.MergeOn = mergeOn;
			return this;
		}

		/// <summary>
		/// <see cref="CellMergingColumnSetting.MergeStrategy"/>
		/// </summary>
		/// <param name="mergeStrategy"></param>
		/// <returns></returns>
		public CellMergingColumnSettingWrapper MergeStrategy(CellMergingMergeStrategy? mergeStrategy)
		{
			this.s.MergeStrategy = mergeStrategy;
			return this;
		}

		/// <summary>
		/// <see cref="CellMergingColumnSetting.MergeStrategyFunction"/>
		/// </summary>
		/// <param name="func"></param>
		/// <returns></returns>
		public CellMergingColumnSettingWrapper MergeStrategyFunction(string func)
		{
			this.s.MergeStrategyFunction = func;
			return this;
		}

		/// <summary>
		/// <see cref="ColumnSetting.ColumnKey"/>
		/// </summary>
		/// <param name="key"></param>
		/// <returns></returns>
		public CellMergingColumnSettingWrapper ColumnKey(string key)
		{
			this.s.ColumnKey = key;
			return this;
		}

		/// <summary>
		/// <see cref="ColumnSetting.ColumnIndex"/>
		/// </summary>
		/// <param name="index"></param>
		/// <returns></returns>
		public CellMergingColumnSettingWrapper ColumnIndex(int index)
		{
			this.s.ColumnIndex = index;
			return this;
		}
		#endregion // wrapped methods
	}
	#endregion //CellMergingColumnSettingWrapper
}