using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	public partial class RadialMenuModel : ModelWidgetBase
	{
#if !MOBILE
		/// <summary>
		/// Gets or sets the ID of the igRadialGauge container.
		/// </summary>
		public string ID
		{
			get;
			set;
		}
#endif
	
		/// <summary>
		/// Gets or sets the width of the igRadialMenu container.
		/// </summary>
		public string Width
		{
			get
			{
				return GetString("width");
			}
			set
			{
				SetString("width", value);
			}
		}

		/// <summary>
		/// Gets or sets the height of the igRadialMenu container.
		/// </summary>
		public string Height
		{
			get
			{
				return GetString("height");
			}
			set
			{
				SetString("height", value);
			}
		}

		/// <summary>
		/// The name of the child whose children should be displayed within the menu.
		/// </summary>
		public string CurrentOpenMenuItemName
		{
			get
			{
				return GetString("currentOpenMenuItemName");
			}
			set
			{
				SetString("currentOpenMenuItemName", value);
			}
		}

		/// <summary>
		/// The root items for the menu.
		/// </summary>
		public List<RadialMenuItemBaseModel> Items
		{
			get { return GetIEnumerable<List<RadialMenuItemBaseModel>>("items"); }
			set { SetIEnumerable("items", value); }
		}

		/// <summary>
		/// Sets custom attributes of the div on which the gauge widget will be created.
		/// </summary>
		public IDictionary<string, object> HtmlAttributes { get; set; }
	}
}