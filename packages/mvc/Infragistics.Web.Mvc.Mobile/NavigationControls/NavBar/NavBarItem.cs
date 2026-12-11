#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.ComponentModel;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Model representing an item in a jQuery Mobile nav bar
	/// </summary>
	public class NavBarItem : MobileWidgetBase, ILinkWidget
	{
		#region Private Members
		private string _text;
		private string _href;
		private string _target;
		#endregion

		#region Constructor
		/// <summary>
		/// creates a new Preset with default values
		/// </summary>
		public NavBarItem()
		{
			_text = "";
		}
		#endregion //Constructor

		#region Properties

		/// <summary>
		/// The text dislayed in the nav bar item
		/// </summary>
		public string Text
		{
			get { return _text; }
			set { _text = value; }
		}

		/// <summary>
		/// The href attribute set on the nav bar item
		/// </summary>
		public string NavigateUrl
		{
			get { return _href; }
			set { _href = value; }
		}

		/// <summary>
		/// Gets/sets the icon to use for the nav bar item
		/// </summary>
		public string Icon
		{
			get { return GetString("icon"); }
			set { SetString("icon", value); }
		}

		/// <summary>
		/// Gets/sets the Target to use for this link.  Same as regular hyperlink target options
		/// </summary>
		public string Target
		{
			get { return _target; }
			set { _target = value; }
		}

		/// <summary>
		/// Gets/sets whether ajax is used to fetch this page
		/// </summary>
		public bool? Ajax
		{
			get { return GetBool("ajax"); }
			set { SetBool("ajax", value); }
		}

		/// <summary>
		/// Gets/sets whether to reverse page animations during transition
		/// </summary>
		public bool ReverseDirection
		{
			get { return GetString("direction") == "reverse"; }
			set
			{
				if (value)
					SetString("direction", "reverse");
				else
					this.Store.Remove("direction");
			}
		}

		/// <summary>
		/// Gets/sets whether dom caching is turned on for this link
		/// </summary>
		public bool? DomCache
		{
			get { return GetBool("domCache"); }
			set { SetBool("domCache", value); }
		}

		/// <summary>
		/// Gets/sets whether the destination page is prefetched to speed up performance
		/// </summary>
		public bool? Prefetch
		{
			get { return GetBool("prefetch"); }
			set { SetBool("prefetch", value); }
		}

		/// <summary>
		/// Gets/sets the transition to use when navigating to the new content
		/// </summary>
		public string Transition
		{
			get { return GetString("transition"); }
			set { SetString("transition", value); }
		}

		/// <summary>
		/// Gets/sets the relationship of the destination as it relates to the current page. 
		/// It can be nothing (multi-page template), an external page, the page can be shown 
		/// as a popup or dialog, or the link could act as a back button.  It sets the data-rel
		/// attribute
		/// </summary>
		public string DestinationRelationship
		{
			get { return GetString("rel"); }
			set { SetString("rel", value); }

		}

		/// <summary>
		/// Returns false and is hidden
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool? Mini
		{
			get
			{
				return false;
			}
			set
			{
				throw new NotSupportedException(string.Format(SR.GetString("LE_CannotSetPropertyMessage", "Mini", this.GetType().Name)));
			}
		}

		/// <summary>
		/// Returns false and is hidden
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool UseNative
		{
			get
			{
				return false;
			}
			set
			{
				throw new NotSupportedException(string.Format(SR.GetString("LE_CannotSetPropertyMessage", "UseNative", this.GetType().Name)));
			}
		}

		#endregion // Properties

		#region Overrides
		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "NavBarItem"; } }

		/// <summary>
		/// Sets the ID of the element that will be rendered for this model
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public new string ID { get; set; }

		/// <summary>
		/// Returns the selector used to identify this widget on the client
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override string Selector
		{
			get { return base.Selector; }
			set { base.Selector = value; }
		}
		#endregion
	}
}