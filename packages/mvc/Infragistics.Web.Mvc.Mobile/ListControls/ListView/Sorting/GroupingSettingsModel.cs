#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.ComponentModel;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options available for customizing grouping
	/// </summary>
	public class GroupingSettingsModel : MobileModelBase
	{
		#region Members
		private PageCaptionModel _owner;
		#endregion

		#region Constructor
		/// <summary>
		/// Create GroupingSettingsModel
		/// </summary>
		public GroupingSettingsModel()
			: base()
		{
			InitialExpandedState = ExpandedState.Expanded;
		}

		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Hides this property
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public new string ID
		{
			get { return string.Empty; }
		}

		/// <summary>
		/// This determines whether the dividers for grouping are rendered as collapsible widgets
		/// </summary>
		public bool? EnableCollapsibleDividers
		{
			get { return GetBool("enableCollapsibleDividers"); }
			set { SetBool("enableCollapsibleDividers", value); }
		}

		/// <summary>
		/// When dividers are not templated, whether to show the count bubble
		/// </summary>
		public bool? ShowCountBubble
		{
			get { return GetBool("showCountBubble"); }
			set { SetBool("showCountBubble", value); }
		}

		/// <summary>
		/// Whether the group dividers will show initially as expanded or collapsed.
		/// </summary>
		public ExpandedState InitialExpandedState
		{
			get { return GetString("initialExpandedState") == "expanded" ? ExpandedState.Expanded : ExpandedState.Collapsed; }
			set { SetString("initialExpandedState", value == ExpandedState.Collapsed ? "collapsed" : "expanded"); }
		}

		/// <summary>
		/// The icon to use for collapsible group dividers when it is collapsed
		/// </summary>
		public string CollapsedIcon
		{
			get { return GetString("collapsedIcon"); }
			set { SetString("collapsedIcon", value); }
		}

		/// <summary>
		/// The icon to use for collapsible group dividers when it is expanded
		/// </summary>
		public string ExpandedIcon
		{
			get { return GetString("expandedIcon"); }
			set { SetString("expandedIcon", value); }
		}

		/// <summary>
		/// The string to use as the cue text when the group is expanded.  {0} is replaced by the group name.
		/// </summary>
		public string ExpandedCueText
		{
			get { return GetString("expandedCueText"); }
			set { SetString("expandedCueText", value); }
		}

		/// <summary>
		/// The string to use as the cue text when the group is collapsed.  {0} is replaced by the group name.
		/// </summary>
		public string CollapsedCueText
		{
			get { return GetString("collapsedCueText"); }
			set { SetString("collapsedCueText", value); }
		}

		#endregion // Public Properties

		#region Overrides
		/// <summary>
		/// Returns the selector to find fixed toolbars widgets via JavaScript
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override string Selector
		{
			get
			{
				return string.Empty;
			}
			set
			{
			}
		}
		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override string IdName { get { return string.Empty; } }
		#endregion
	}

	/// <summary>
	/// An enumeration representing a two state system- collapsed and expanded
	/// </summary>
	public enum ExpandedState
	{
		/// <summary>
		/// Represents a collapsed state
		/// </summary>
		Collapsed = 0,
		/// <summary>
		/// Represents a expanded state
		/// </summary>
		Expanded = 1,
	}
}