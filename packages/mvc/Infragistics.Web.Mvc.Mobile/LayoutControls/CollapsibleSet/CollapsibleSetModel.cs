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
	/// Class describing options available for the Mobile CollapsibleSet.
	/// </summary>
	public class CollapsibleSetModel : ContentModel
	{
		#region private members
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create CollapsibleSetModel
		/// </summary>
		public CollapsibleSetModel():base()
		{
		}
		/// <summary>
		/// Create CollapsibleSetModel with the given context
		/// </summary>
		public CollapsibleSetModel(ViewContext context)
			: base(context)
		{
		}
		#endregion // Constructor

		#region Public Properties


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
		/// Returns the selector to find CollapsibleSet widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='collapsible-set')";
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
		public override string IdName { get { return "CollapsibleSet"; } }
		#endregion
	}
}