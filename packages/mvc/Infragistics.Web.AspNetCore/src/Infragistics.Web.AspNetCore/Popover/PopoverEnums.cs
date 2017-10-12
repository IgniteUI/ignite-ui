namespace Infragistics.Web.Mvc
{
	#region enum PopoverPosition
	/// <summary>
	/// Controls the position of the tooltip according to the target element.
	/// </summary>
	public enum PopoverPosition
	{
		/// <summary>
		/// Lets the Popover choose a position depending on available space with the following priority balanced > end > start
		/// </summary>
		Auto = 0,
		/// <summary>
		/// The Popover is positioned in the middle according to the target element 
		/// </summary>
		Balanced = 1,
		/// <summary>
		/// The Popover is positioned in the start according to the target element 
		/// </summary>
		Start = 2,
		/// <summary>
		/// The Popover is positioned in the end according to the target element 
		/// </summary>
		End = 3
	}
	#endregion

	#region enum PopoverDirection
	/// <summary>
	/// Controls the direction in which the control shows relative to the target element.
	/// </summary>
	public enum PopoverDirection
	{
		/// <summary>
		/// Lets the control show on the side where enough space is available with the following priority bottom > top > right > left.
		/// </summary>
		Auto = 0,
		/// <summary>
		/// The Popover is shown on the left of the target element 
		/// </summary>
		Left = 1,
		/// <summary>
		/// The Popover is shown on the right of the target element 
		/// </summary>
		Right = 2,
		/// <summary>
		/// The Popover is shown above the target element
		/// </summary>
		Top = 3,
		/// <summary>
		/// The Popover is shown below the target element
		/// </summary>
		Bottom = 4
	}
	#endregion

	#region enum PopoverDirectionPriority
	/// <summary>
	/// All possible directions to be added in the specified order to the priority list.
	/// </summary>
	public enum PopoverDirectionPriority
	{
		/// <summary>
		/// The Popover is shown on the left of the target element 
		/// </summary>
		Left = 0,
		/// <summary>
		/// The Popover is shown on the right of the target element 
		/// </summary>
		Right = 1,
		/// <summary>
		/// The Popover is shown above the target element
		/// </summary>
		Top = 2,
		/// <summary>
		/// The Popover is shown below the target element
		/// </summary>
		Bottom = 3
	}
	#endregion

	#region enum ShowOn
	/// <summary>
	/// Sets the event on which the popover will be shown.
	/// </summary>
	public enum ShowOn
	{
		/// <summary>
		/// The Popover is shown when the mouse enters the target element
		/// </summary>
		MouseEnter = 0,
		/// <summary>
		/// The Popover is shown when clicking the target element
		/// </summary>
		Click = 1,
		/// <summary>
		/// The Popover is shown when the target element is on focus
		/// </summary>
		Focus = 2
	}
	#endregion
}