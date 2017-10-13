using System;
using System.Collections.Generic;
using System.Linq;
using Infragistics.Web.Mvc.Grid.ColumnMoving;
using Infragistics.Web.Mvc.Framework;


namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid ColumnMoving object
	/// </summary>
	public abstract class BaseGridColumnMovingWrapper<T, TOut> : LocalizationFeatureWrapper<T, TOut>
		where T : GridColumnMoving, new()
		where TOut : BaseGridColumnMovingWrapper<T, TOut>
	{
		#region Chained Methods
		/// <summary>
		/// Column moving locale settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut Locale(Action<ColumnMovingLocaleBuilder<ColumnMovingLocale>> builder)
		{
			var b = new ColumnMovingLocaleBuilder<ColumnMovingLocale>();
			builder(b);
			this.f.Locale = b.Locale;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridColumnMoving.ColumnSettings"/>
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut ColumnSettings(Action<ColumnMovingSettingBuilder<ColumnMovingSetting>> builder)
		{
			var b = new ColumnMovingSettingBuilder<ColumnMovingSetting>();
			builder(b);
			this.f.ColumnSettings = b.Settings;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.Mode"/>
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public TOut Mode(MovingMode? mode)
		{
			this.f.Mode = mode;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MoveType"/>
		/// </summary>
		/// <param name="Type"></param>
		/// <returns></returns>
		public TOut MoveType(MovingType? Type)
		{
			this.f.MoveType = Type;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.AddMovingDropdown"/>
		/// </summary>
		/// <param name="addDropdown"></param>
		/// <returns></returns>
		public TOut AddMovingDropdown(bool? addDropdown)
		{
			this.f.AddMovingDropdown = addDropdown;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogWidth"/>
		/// </summary>
		/// <param name="dialogWidth"></param>
		/// <returns></returns>
		public TOut MovingDialogWidth(string dialogWidth)
		{
			this.f.MovingDialogWidth = dialogWidth;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogHeight"/>
		/// </summary>
		/// <param name="dialogHeight"></param>
		/// <returns></returns>
		public TOut MovingDialogHeight(string dialogHeight)
		{
			this.f.MovingDialogHeight = dialogHeight;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogAnimationDuration"/>
		/// </summary>
		/// <param name="animationDuration"></param>
		/// <returns></returns>
		public TOut MovingDialogAnimationDuration(int? animationDuration)
		{
			this.f.MovingDialogAnimationDuration = animationDuration;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingAcceptanceTolerance"/>
		/// </summary>
		/// <param name="tolerance"></param>
		/// <returns></returns>
		public TOut MovingAcceptanceTolerance(int? tolerance)
		{
			this.f.MovingAcceptanceTolerance = tolerance;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingScrollTolerance"/>
		/// </summary>
		/// <param name="tolerance"></param>
		/// <returns></returns>
		public TOut MovingScrollTolerance(int? tolerance)
		{
			this.f.MovingScrollTolerance = tolerance;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.ScrollSpeedMultiplier"/>
		/// </summary>
		/// <param name="multiplier"></param>
		/// <returns></returns>
		public TOut ScrollSpeedMultiplier(double? multiplier)
		{
			this.f.ScrollSpeedMultiplier = multiplier;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.ScrollDelta"/>
		/// </summary>
		/// <param name="delta"></param>
		/// <returns></returns>
		public TOut ScrollDelta(int? delta)
		{
			this.f.ScrollDelta = delta;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.HideHeaderContentsDuringDrag"/>
		/// </summary>
		/// <param name="hide"></param>
		/// <returns></returns>
		public TOut HideHeaderContentsDuringDrag(bool? hide)
		{
			this.f.HideHeaderContentsDuringDrag = hide;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DragHelperOpacity"/>
		/// </summary>
		/// <param name="opacity"></param>
		/// <returns></returns>
		public TOut DragHelperOpacity(double? opacity)
		{
			this.f.DragHelperOpacity = opacity;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogCaptionButtonDesc"/>
		/// </summary>
		/// <param name="buttonDesc"></param>
		/// <returns></returns>
		public TOut MovingDialogCaptionButtonDesc(string buttonDesc)
		{
			this.f.MovingDialogCaptionButtonDesc = buttonDesc;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogCaptionButtonAsc"/>
		/// </summary>
		/// <param name="buttonAsc"></param>
		/// <returns></returns>
		public TOut MovingDialogCaptionButtonAsc(string buttonAsc)
		{
			this.f.MovingDialogCaptionButtonAsc = buttonAsc;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogCaptionText"/>
		/// </summary>
		/// <param name="captionText"></param>
		/// <returns></returns>
		public TOut MovingDialogCaptionText(string captionText)
		{
			this.f.MovingDialogCaptionText = captionText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogDisplayText"/>
		/// </summary>
		/// <param name="displayText"></param>
		/// <returns></returns>
		public TOut MovingDialogDisplayText(string displayText)
		{
			this.f.MovingDialogDisplayText = displayText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogDropTooltipText"/>
		/// </summary>
		/// <param name="dropTooltipText"></param>
		/// <returns></returns>
		public TOut MovingDialogDropTooltipText(string dropTooltipText)
		{
			this.f.MovingDialogDropTooltipText = dropTooltipText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.MovingDialogDropTooltipMarkup"/>
		/// </summary>
		/// <param name="dropTooltipMarkup"></param>
		/// <returns></returns>
		public TOut MovingDialogDropTooltipMarkup(string dropTooltipMarkup)
		{
			this.f.MovingDialogDropTooltipMarkup = dropTooltipMarkup;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveLeftText"/>
		/// </summary>
		/// <param name="moveLeftText"></param>
		/// <returns></returns>
		public TOut DropDownMoveLeftText(string moveLeftText)
		{
			this.f.DropDownMoveLeftText = moveLeftText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveRightText"/>
		/// </summary>
		/// <param name="moveRightText"></param>
		/// <returns></returns>
		public TOut DropDownMoveRightText(string moveRightText)
		{
			this.f.DropDownMoveRightText = moveRightText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveFirstText"/>
		/// </summary>
		/// <param name="moveFirstText"></param>
		/// <returns></returns>
		public TOut DropDownMoveFirstText(string moveFirstText)
		{
			this.f.DropDownMoveFirstText = moveFirstText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DropDownMoveLastText"/>
		/// </summary>
		/// <param name="moveLastText"></param>
		/// <returns></returns>
		public TOut DropDownMoveLastText(string moveLastText)
		{
			this.f.DropDownMoveLastText = moveLastText;
			return this as TOut;
		}
		/// <summary>
		/// Controls containment behavior of column moving dialog.
		/// </summary>
		/// <param name="columnMovingDialogContainment"></param>
		/// <returns></returns>
		public TOut ColumnMovingDialogContainment(string columnMovingDialogContainment)
		{
			this.f.ColumnMovingDialogContainment = columnMovingDialogContainment;
			return this as TOut;
		}

		/// <summary>
		/// Specifies caption text for the feature chooser submenu button
		/// </summary>
		/// <param name="featureChooserSubmenuText"></param>
		/// <returns></returns>
		public TOut FeatureChooserSubmenuText(string featureChooserSubmenuText)
		{
			this.f.FeatureChooserSubmenuText = featureChooserSubmenuText;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridColumnMoving.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public TOut DialogWidget(string dialogWidget)
		{
			this.f.DialogWidget = dialogWidget;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			this.f.ClientEvents = clientEvents;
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
			this.f.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			this.f.Inherit = inherit;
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
				return this.f;
			}
		}
		#endregion // Reference to GridColumnMoving

	}
}