#region usings
using System;
using System.Collections.Generic;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region GridCellMergingWrapper
	/// <summary>
	/// wrapper around the grid row selectors object
	/// </summary>
	public class GridCellMergingWrapper
	{
		#region Members
		private GridCellMerging m = new GridCellMerging();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="GridCellMerging.MergeType"/>
		/// </summary>
		/// <param name="mergeType"></param>
		/// <returns></returns>
		public GridCellMergingWrapper MergeType(CellMergingMergeType? mergeType)
		{
			m.MergeType = mergeType;
			return this;
		}

		/// <summary>
		/// <see cref="GridCellMerging.MergeOn"/>
		/// </summary>
		/// <param name="mergeOn"></param>
		/// <returns></returns>
		public GridCellMergingWrapper MergeOn(CellMergingMergeOn? mergeOn)
		{
			m.MergeOn = mergeOn;
			return this;
		}

		/// <summary>
		/// <see cref="GridCellMerging.MergeStrategy"/>
		/// </summary>
		/// <param name="mergeStrategy"></param>
		/// <returns></returns>
		public GridCellMergingWrapper MergeStrategy(CellMergingMergeStrategy? mergeStrategy)
		{
			m.MergeStrategy = mergeStrategy;
			return this;
		}
		
		/// <summary>
		/// <see cref="GridCellMerging.MergeStrategyFunction"/>
		/// </summary>
		/// <param name="func"></param>
		/// <returns></returns>
		public GridCellMergingWrapper MergeStrategyFunction(string func)
		{
			m.MergeStrategyFunction = func;
			return this;
		}

		/// <summary>
		/// cell merging column settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public GridCellMergingWrapper ColumnSettings(Action<CellMergingColumnSettingBuilder<CellMergingColumnSetting>> builder)
		{
			var b = new CellMergingColumnSettingBuilder<CellMergingColumnSetting>();
			builder(b);
			m.ColumnSettings = b.Settings;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridCellMergingWrapper ClientEvents(Dictionary<string, string> clientEvents)
		{
			m.ClientEvents = clientEvents;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="eventHandler"></param>
		/// <returns></returns>
		public GridCellMergingWrapper AddClientEvent(string eventName, string eventHandler)
		{
			m.AddClientEvent(eventName, eventHandler);
			return this;
		}
		#endregion // Chained Methods

		#region Reference to GridCellMerging
		/// <summary>
		/// <see cref="GridCellMerging"/>
		/// </summary>
		public GridCellMerging CellMerging
		{
			get
			{
				return this.m;
			}
		}
		#endregion // Reference to GridCellMerging

		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public GridCellMergingWrapper Inherit(bool? inherit)
		{
			m.Inherit = inherit;
			return this;
		}

	}
	#endregion //GridCellMergingWrapper
}