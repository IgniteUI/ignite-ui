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
	/// Class describing options available for the Mobile Link.
	/// </summary>
	public class LinkModel : ButtonModel, ILinkWidget
	{
		#region private members
		private string _href;
		private string _target;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create LinkModel
		/// </summary>
		public LinkModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the href attribute on the hyperlink
		/// </summary>
		public string NavigateUrl
		{
			get { return _href; }
			set { _href = value; }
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
		/// Gets/sets the mode in which this link should render
		/// </summary>
		public LinkRenderMode RenderMode
		{
			get
			{
				string val = this.GetString("role");
				if (val == "none")
					return LinkRenderMode.Native;
				if (val == "button")
					return LinkRenderMode.Button;
				return LinkRenderMode.Link;
			}
			set
			{
				if (value == LinkRenderMode.Link)
					this.Store.Remove("role");
				else if (value == LinkRenderMode.Button)
					this.SetString("role", "button");
				else
					this.SetString("role", "none");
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

		/// <summary>
		/// Returns false and is hidden
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool IsSubmitButton
		{
			get
			{
				return false;
			}
			set
			{
				throw new NotSupportedException(string.Format(SR.GetString("LE_CannotSetPropertyMessage", "IsSubmitButton", this.GetType().Name)));
			}
		}

		
		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find Link widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='button')";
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
		public override string IdName { get { return "Link"; } }
		#endregion
	}
}