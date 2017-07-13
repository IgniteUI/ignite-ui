#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options available for the Mobile Collapsible container.
	/// </summary>
	public class CollapsibleModel : ContentModel
	{
		#region private members
		private string _text;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create CollapsibleModel
		/// </summary>
		public CollapsibleModel()
			: base()
		{
			this.ExpandCueText = SR.GetString("Collapsible_ExpandCueText");
			this.CollapseCueText = SR.GetString("Collapsible_CollapseCueText");
		}
		/// <summary>
		/// Create CollapsibleModel with the given context
		/// </summary>
		public CollapsibleModel(ViewContext context)
			: base(context)
		{
			this.ExpandCueText = SR.GetString("Collapsible_ExpandCueText");
			this.CollapseCueText = SR.GetString("Collapsible_CollapseCueText");
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the text to display in the collapsible header
		/// </summary>
		public string HeaderText
		{
			get { return _text; }
			set { _text = value; }
		}

		/// <summary>
		/// Gets/sets whether the container is collapsed to start
		/// </summary>
		public bool? Collapsed
		{
			get { return GetBool("collapsed"); }
			set { SetBool("collapsed", value); }
		}

		/// <summary>
		/// Gets/sets the swatch to use as the content theme
		/// </summary>
		public string ContentTheme
		{
			get { return GetString("contentTheme"); }
			set { SetString("contentTheme", value); }
		}

		/// <summary>
		/// Gets/sets the position of the icon (if there is one)
		/// </summary>
		public string IconPosition
		{
			get { return GetString("iconpos"); }
			set { SetString("iconpos", value); }
		}

		/// <summary>
		/// Gets/sets whether to render with mini styles
		/// </summary>
		public override bool? Mini
		{
			get { return GetBool("mini"); }
			set { SetBool("mini", value); }
		}

		/// <summary>
		/// Gets/sets the text to display as a cue to expand the collapsible widget.  This text 
		/// is used to provide audible feedback for users with screen reader software.
		/// </summary>
		public string ExpandCueText
		{
			get { return GetString("expandCueText"); }
			set { SetString("expandCueText", value); }
		}

		/// <summary>
		/// Gets/sets the text to display as a cue to collapse the collapsible widget.  This text 
		/// is used to provide audible feedback for users with screen reader software.
		/// </summary>
		public string CollapseCueText
		{
			get { return GetString("collapseCueText"); }
			set { SetString("collapseCueText", value); }
		}

		#region Introduced in JQM 1.2
		/// <summary>
		/// Gets/sets whether the collapsible is rendered as inset.
		/// </summary>
		/// <remarks>This property was introduced in 1.2.  Prior to that, it always rendered inset.</remarks>
		public bool? Inset
		{
			get { return GetBool("inset"); }
			set { SetBool("inset", value); }
		}
		/// <summary>
		/// Gets/sets the icon to use when the collapsible is expanded.
		/// </summary>
		/// <remarks>This property was introduced in 1.2.  Prior to that, it always used minus.</remarks>
		public string ExpandedIcon
		{
			get { return GetString("expandedIcon"); }
			set { SetString("expandedIcon", value); }
		}
		/// <summary>
		/// Gets/sets the icon to use when the collapsible is collapsed.
		/// </summary>
		/// <remarks>This property was introduced in 1.2.  Prior to that, it always used plus.</remarks>
		public string CollapsedIcon
		{
			get { return GetString("collapsedIcon"); }
			set { SetString("collapsedIcon", value); }
		}
		#endregion

		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find PageHeader widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='collapsible')";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "Collapsible"; } }
		#endregion

	}
}