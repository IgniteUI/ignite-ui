using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid ColumnMoving object
	/// </summary>
	public abstract class BaseGridColumnMovingWrapper<T, TOut>
		where T : GridColumnMoving, new()
		where TOut : BaseGridColumnMovingWrapper<T, TOut>
	{
		#region Members
		internal T s = new T();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="GridColumnMoving.ColumnSettings"/>
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut ColumnSettings(Action<ColumnMovingSettingBuilder<ColumnMovingSetting>> builder)
		{
			var b = new ColumnMovingSettingBuilder<ColumnMovingSetting>();
			builder(b);
			this.s.ColumnSettings = b.Settings;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.Mode"/>
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public TOut Mode(MovingMode? mode)
		{
			s.Mode = mode;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MoveType"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		public TOut MoveType(MovingType? type)
		{
			s.MoveType = type;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.AddMovingDropdown"/>
		/// </summary>
		/// <param name="addDropdown"></param>
		/// <returns></returns>
		public TOut AddMovingDropdown(bool? addDropdown)
		{
			s.AddMovingDropdown = addDropdown;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogWidth"/>
		/// </summary>
		/// <param name="dialogWidth"></param>
		/// <returns></returns>
		public TOut MovingDialogWidth(string dialogWidth)
		{
			s.MovingDialogWidth = dialogWidth;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogHeight"/>
		/// </summary>
		/// <param name="dialogHeight"></param>
		/// <returns></returns>
		public TOut MovingDialogHeight(string dialogHeight)
		{
			s.MovingDialogHeight = dialogHeight;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogAnimationDuration"/>
		/// </summary>
		/// <param name="animationDuration"></param>
		/// <returns></returns>
		public TOut MovingDialogAnimationDuration(int? animationDuration)
		{
			s.MovingDialogAnimationDuration = animationDuration;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingAcceptanceTolerance"/>
		/// </summary>
		/// <param name="tolerance"></param>
		/// <returns></returns>
		public TOut MovingAcceptanceTolerance(int? tolerance)
		{
			s.MovingAcceptanceTolerance = tolerance;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingScrollTolerance"/>
		/// </summary>
		/// <param name="tolerance"></param>
		/// <returns></returns>
		public TOut MovingScrollTolerance(int? tolerance)
		{
			s.MovingScrollTolerance = tolerance;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.ScrollSpeedMultiplier"/>
		/// </summary>
		/// <param name="multiplier"></param>
		/// <returns></returns>
		public TOut ScrollSpeedMultiplier(double? multiplier)
		{
			s.ScrollSpeedMultiplier = multiplier;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.ScrollDelta"/>
		/// </summary>
		/// <param name="delta"></param>
		/// <returns></returns>
		public TOut ScrollDelta(int? delta)
		{
			s.ScrollDelta = delta;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.HideHeaderContentsDuringDrag"/>
		/// </summary>
		/// <param name="hide"></param>
		/// <returns></returns>
		public TOut HideHeaderContentsDuringDrag(bool? hide)
		{
			s.HideHeaderContentsDuringDrag = hide;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DragHelperOpacity"/>
		/// </summary>
		/// <param name="opacity"></param>
		/// <returns></returns>
		public TOut DragHelperOpacity(double? opacity)
		{
			s.DragHelperOpacity = opacity;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogCaptionButtonDesc"/>
		/// </summary>
		/// <param name="buttonDesc"></param>
		/// <returns></returns>
		public TOut MovingDialogCaptionButtonDesc(string buttonDesc)
		{
			s.MovingDialogCaptionButtonDesc = buttonDesc;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogCaptionButtonAsc"/>
		/// </summary>
		/// <param name="buttonAsc"></param>
		/// <returns></returns>
		public TOut MovingDialogCaptionButtonAsc(string buttonAsc)
		{
			s.MovingDialogCaptionButtonAsc = buttonAsc;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogCaptionText"/>
		/// </summary>
		/// <param name="captionText"></param>
		/// <returns></returns>
		public TOut MovingDialogCaptionText(string captionText)
		{
			s.MovingDialogCaptionText = captionText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogDisplayText"/>
		/// </summary>
		/// <param name="displayText"></param>
		/// <returns></returns>
		public TOut MovingDialogDisplayText(string displayText)
		{
			s.MovingDialogDisplayText = displayText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogDropTooltipText"/>
		/// </summary>
		/// <param name="dropTooltipText"></param>
		/// <returns></returns>
		public TOut MovingDialogDropTooltipText(string dropTooltipText)
		{
			s.MovingDialogDropTooltipText = dropTooltipText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogDropTooltipMarkup"/>
		/// </summary>
		/// <param name="dropTooltipMarkup"></param>
		/// <returns></returns>
		public TOut MovingDialogDropTooltipMarkup(string dropTooltipMarkup)
		{
			s.MovingDialogDropTooltipMarkup = dropTooltipMarkup;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveLeftText"/>
		/// </summary>
		/// <param name="moveLeftText"></param>
		/// <returns></returns>
		public TOut DropDownMoveLeftText(string moveLeftText)
		{
			s.DropDownMoveLeftText = moveLeftText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveRightText"/>
		/// </summary>
		/// <param name="moveRightText"></param>
		/// <returns></returns>
		public TOut DropDownMoveRightText(string moveRightText)
		{
			s.DropDownMoveRightText = moveRightText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveFirstText"/>
		/// </summary>
		/// <param name="moveFirstText"></param>
		/// <returns></returns>
		public TOut DropDownMoveFirstText(string moveFirstText)
		{
			s.DropDownMoveFirstText = moveFirstText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveLastText"/>
		/// </summary>
		/// <param name="moveLastText"></param>
		/// <returns></returns>
		public TOut DropDownMoveLastText(string moveLastText)
		{
			s.DropDownMoveLastText = moveLastText;
			return this as TOut;
		}
		/// <summary>
		/// Controls containment behavior of column moving dialog.
		/// </summary>
		/// <param name="columnMovingDialogContainment"></param>
		/// <returns></returns>
		public TOut ColumnMovingDialogContainment(string columnMovingDialogContainment)
		{
			s.ColumnMovingDialogContainment = columnMovingDialogContainment;
			return this as TOut;
		}

		/// <summary>
		/// Specifies caption text for the feature chooser submenu button
		/// </summary>
		/// <param name="featureChooserSubmenuText"></param>
		/// <returns></returns>
		public TOut FeatureChooserSubmenuText(string featureChooserSubmenuText)
		{
			s.FeatureChooserSubmenuText = featureChooserSubmenuText;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			s.ClientEvents = clientEvents;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="eventHandler"></param>
		/// <returns></returns>
		public TOut AddClientEvent(string eventName, string eventHandler)
		{
			s.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public TOut DialogWidget(string dialogWidget)
		{
			s.DialogWidget = dialogWidget;
			return this as TOut;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			s.Inherit = inherit;
			return this as TOut;
		}
		#endregion // Chained Methods

		#region Reference to GridColumnMoving
		/// <summary>
		/// <see cref="GridColumnMoving"/>
		/// </summary>
		public T ColumnMoving
		{
			get
			{
				return this.s;
			}
		}
		#endregion // Reference to GridColumnMoving

	}
}