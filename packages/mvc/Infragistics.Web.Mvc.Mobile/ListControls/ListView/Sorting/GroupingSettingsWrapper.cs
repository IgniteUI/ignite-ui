#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.GroupingSettingsModel"/> model.
	/// </summary>
	public class GroupingSettingsWrapper
	{
		#region Members
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public GroupingSettingsModel GroupingSettings { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// Creates a new GroupingSettingsWrapper
		/// </summary>
		public GroupingSettingsWrapper()
		{
			this.GroupingSettings = new GroupingSettingsModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// <see cref="GroupingSettingsModel.EnableCollapsibleDividers"/>
		/// </summary>
		/// <param name="enableCollapsibleDividers"></param>
		/// <returns></returns>
		public GroupingSettingsWrapper EnableCollapsibleDividers(bool? enableCollapsibleDividers)
		{
			this.GroupingSettings.EnableCollapsibleDividers = enableCollapsibleDividers;
			return this;
		}

		/// <summary>
		/// <see cref="GroupingSettingsModel.ShowCountBubble"/>
		/// </summary>
		/// <param name="showCountBubble"></param>
		/// <returns></returns>
		public GroupingSettingsWrapper ShowCountBubble(bool? showCountBubble)
		{
			this.GroupingSettings.ShowCountBubble = showCountBubble;
			return this;
		}

		/// <summary>
		/// <see cref="GroupingSettingsModel.InitialExpandedState"/>
		/// </summary>
		/// <param name="initialExpandedState"></param>
		/// <returns></returns>
		public GroupingSettingsWrapper InitialExpandedState(ExpandedState initialExpandedState)
		{
			this.GroupingSettings.InitialExpandedState = initialExpandedState;
			return this;
		}

		/// <summary>
		/// <see cref="GroupingSettingsModel.CollapsedIcon"/>
		/// </summary>
		/// <param name="collapsedIcon"></param>
		/// <returns></returns>
		public GroupingSettingsWrapper CollapsedIcon(string collapsedIcon)
		{
			this.GroupingSettings.CollapsedIcon = collapsedIcon;
			return this;
		}
		
		/// <summary>
		/// <see cref="GroupingSettingsModel.ExpandedIcon"/>
		/// </summary>
		/// <param name="expandedIcon"></param>
		/// <returns></returns>
		public GroupingSettingsWrapper ExpandedIcon(string expandedIcon)
		{
			this.GroupingSettings.ExpandedIcon = expandedIcon;
			return this;
		}

		/// <summary>
		/// <see cref="GroupingSettingsModel.CollapsedCueText"/>
		/// </summary>
		/// <param name="collapsedCueText"></param>
		/// <returns></returns>
		public GroupingSettingsWrapper CollapsedCueText(string collapsedCueText)
		{
			this.GroupingSettings.CollapsedCueText = collapsedCueText;
			return this;
		}

		/// <summary>
		/// <see cref="GroupingSettingsModel.ExpandedCueText"/>
		/// </summary>
		/// <param name="expandedCueText"></param>
		/// <returns></returns>
		public GroupingSettingsWrapper ExpandedCueText(string expandedCueText)
		{
			this.GroupingSettings.ExpandedCueText = expandedCueText;
			return this;
		}

		#endregion //Setters (Chaining)

	}
}