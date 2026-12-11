using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by RadialMenu (igRadialMenu widget)
	/// </summary>
	public static class RadialMenuClientEvents
	{
		/// <summary>
		/// Event that occurs when the isOpen of the radial menu is changed to false.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// </summary>
		public const string Closed = "closed";

		/// <summary>
		/// Event that occurs when the isOpen of the radial menu is changed to true.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// </summary>
		public const string Opened = "opened";
	}

	/// <summary>
	/// Names of client events exposed by RadialMenuItemBase
	/// </summary>
	public class RadialMenuItemBaseClientEvents
	{
		/// <summary>
		/// Event that occurs when one navigates back to the item after viewing the child items.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string Closed = "closed";

		/// <summary>
		/// Event that occurs when one navigates to the view the child items..<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string Opened = "opened";
	}

	/// <summary>
	/// Names of client events exposed by RadialMenuItem
	/// </summary>
	public class RadialMenuItemClientEvents
		: RadialMenuItemBaseClientEvents
	{
		/// <summary>
		/// Event that occurs when the item area is clicked.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string Click = "click";

		/// <summary>
		/// Event that occurs when the isChecked of the radial item is changed to true.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string Checked = "checked";

		/// <summary>
		/// Event that occurs when the isChecked of the radial item is changed to false.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string Unchecked = "unchecked";
	}
	
	/// <summary>
	/// Names of client events exposed by RadialMenuNumericItem
	/// </summary>
	public class RadialMenuNumericItemClientEvents
		: RadialMenuItemClientEvents
	{
		/// <summary>
		/// Event that occurs when the Value property is changed.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.oldValue to obtain the previous value.<br></br>
		/// Use ui.newValue to obtain the new value.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string ValueChanged = "valueChanged";
	}

	/// <summary>
	/// Names of client events exposed by RadialMenuColorItemBase
	/// </summary>
	public class RadialMenuColorItemBaseClientEvents
		: RadialMenuItemClientEvents
	{
		/// <summary>
		/// Event that occurs when the Color property is changed.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.oldValue to obtain the previous value.<br></br>
		/// Use ui.newValue to obtain the new value.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string ColorChanged = "colorChanged";
	}

	/// <summary>
	/// Names of client events exposed by RadialMenuColorWell
	/// </summary>
	public class RadialMenuColorWellClientEvents
		: RadialMenuColorItemBaseClientEvents
	{
	}

	/// <summary>
	/// Names of client events exposed by RadialMenuColorItem
	/// </summary>
	public class RadialMenuColorItemClientEvents
		: RadialMenuColorItemBaseClientEvents
	{
		/// <summary>
		/// Event that occurs when the item area of a descendant color well is clicked.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string ColorWellClick = "colorWellClick";
	}

	/// <summary>
	/// Names of client events exposed by RadialMenuNumericGauge
	/// </summary>
	public class RadialMenuNumericGaugeClientEvents
	{
		/// <summary>
		/// Event that occurs when the Value property is changed.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.oldValue to obtain the previous value.<br></br>
		/// Use ui.newValue to obtain the new value.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string ValueChanged = "valueChanged";

		/// <summary>
		/// Event that occurs when the PendingValue property is changed.<br></br>
		/// Function takes first argument null and second argument ui.<br></br>
		/// Use ui.owner to obtain reference to radial menu widget.<br></br>
		/// Use ui.oldValue to obtain the previous value.<br></br>
		/// Use ui.newValue to obtain the new value.<br></br>
		/// Use ui.item to obtain reference to the item.<br></br>
		/// </summary>
		public const string PendingValueChanged = "pendingValueChanged";
	}
}