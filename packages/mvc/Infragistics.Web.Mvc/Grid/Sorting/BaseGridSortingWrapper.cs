using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid Sorting object
	/// </summary>
	public abstract class BaseGridSortingWrapper<T, TOut>
		where T : GridSorting, new()
		where TOut : BaseGridSortingWrapper<T, TOut>
	{

		#region Members
		internal T s = new T();
		#endregion //Members

		#region Public properties
		/// <summary>
		/// <see cref="GridSorting"/>
		/// </summary>
		public T Sorting
		{
			get
			{
				return this.s;
			}
		}
		#endregion

		#region Chained Methods
		/// <summary>
		/// sorting column settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut ColumnSettings(Action<ColumnSortingSettingBuilder<ColumnSortingSetting>> builder)
		{
			var b = new ColumnSortingSettingBuilder<ColumnSortingSetting>();
			builder(b);
			this.s.ColumnSettings = b.Settings;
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

		/// <summary>
		/// operation type 
		/// <see cref="GridSorting.Type"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		public TOut Type(OpType type)
		{
			s.Type = type;
			return this as TOut;
		}

		/// <summary>
		/// case sensitive
		/// <see cref="GridSorting.CaseSensitive"/>
		/// </summary>
		/// <param name="caseSensitive"></param>
		/// <returns></returns>
		public TOut CaseSensitive(bool caseSensitive)
		{
			s.CaseSensitive = caseSensitive;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.ApplySortedColumnCss"/>
		/// </summary>
		/// <param name="applySortedColumnCss"></param>
		/// <returns></returns>
		public TOut ApplyColumnCss(bool applySortedColumnCss)
		{
			s.ApplySortedColumnCss = applySortedColumnCss;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.SortUrlKey"/>
		/// </summary>
		/// <param name="sortUrlKey"></param>
		/// <returns></returns>
		public TOut SortUrlKey(string sortUrlKey)
		{
			s.SortUrlKey = sortUrlKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.SortUrlKeyAscValue"/>
		/// </summary>
		/// <param name="sortUrlKeyAscValue"></param>
		/// <returns></returns>
		public TOut SortUrlAscValueKey(string sortUrlKeyAscValue)
		{
			s.SortUrlKeyAscValue = sortUrlKeyAscValue;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.SortUrlKeyDescValue"/>
		/// </summary>
		/// <param name="sortUrlKeyDescValue"></param>
		/// <returns></returns>
		public TOut SortUrlKeyDescValue(string sortUrlKeyDescValue)
		{
			s.SortUrlKeyDescValue = sortUrlKeyDescValue;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.Mode"/>
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public TOut Mode(SortingMode mode)
		{
			s.Mode = mode;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.FirstSortDirection"/>
		/// </summary>
		/// <param name="firstSortDirection"></param>
		/// <returns></returns>
		public TOut FirstSortDirection(string firstSortDirection)
		{
			s.FirstSortDirection = firstSortDirection;
			return this as TOut;
		}
		/// <summary>
		/// custom sort function(or name of the function as a string) accepting three parameters - the data to be sorted, an array of data source field definitions, and the direction to sort with (optional). The function should return the sorted data array
		/// </summary>
		/// <param name="customSortFunction"></param>
		/// <returns></returns>
		public TOut CustomSortFunction(string customSortFunction)
		{
			s.CustomSortFunction = customSortFunction;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridSorting.SortedColumnTooltip"/>
		/// </summary>
		/// <param name="sortedColumnTooltip"></param>
		/// <returns></returns>
		public TOut SortedColumnTooltip(string sortedColumnTooltip)
		{
			s.SortedColumnTooltip = sortedColumnTooltip;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.UnsortedColumnTooltip"/>
		/// </summary>
		/// <param name="unsortedColumnTooltip"></param>
		/// <returns></returns>
		public TOut UnsortedColumnTooltip(string unsortedColumnTooltip)
		{
			s.UnsortedColumnTooltip = unsortedColumnTooltip;
			return this as TOut;
		}

		/// <summary>
		///
		/// </summary>
		/// <param name="modalDialogCaptionText"></param>
		/// <returns></returns>
		public TOut ModalDialogCaptionText(string modalDialogCaptionText)
		{
			s.ModalDialogCaptionText = modalDialogCaptionText;
			return this as TOut;
		}

		/// <summary>
		///
		/// </summary>
		/// <param name="modalDialogButtonApplyText"></param>
		/// <returns></returns>
		public TOut ModalDialogButtonApplyText(string modalDialogButtonApplyText)
		{
			s.ModalDialogButtonApplyText = modalDialogButtonApplyText;
			return this as TOut;
		}

		/// <summary>
		///
		/// </summary>
		/// <param name="modalDialogButtonCancelText"></param>
		/// <returns></returns>
		public TOut ModalDialogButtonCancelText(string modalDialogButtonCancelText)
		{
			s.ModalDialogButtonCancelText = modalDialogButtonCancelText;
			return this as TOut;
		}
		/// <summary>
		/// Controls containment behavior of multiple sorting dialog.
		/// </summary>
		/// <param name="sortingDialogContainment"></param>
		/// <returns></returns>
		public TOut SortingDialogContainment(string sortingDialogContainment)
		{
			s.SortingDialogContainment = sortingDialogContainment;
			return this as TOut;
		}


		/// <summary>
		/// modal dialog sort on click
		/// </summary>
		/// <param name="modalDialogSortOnClick"></param>
		/// <returns></returns>
		public TOut ModalDialogSortOnClick(bool modalDialogSortOnClick)
		{
			s.ModalDialogSortOnClick = modalDialogSortOnClick;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog sort by button text
		/// </summary>
		/// <param name="modalDialogSortByButtonText"></param>
		/// <returns></returns>
		public TOut ModalDialogSortByButtonText(string modalDialogSortByButtonText)
		{
			s.ModalDialogSortByButtonText = modalDialogSortByButtonText;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog reset button label
		/// </summary>
		/// <param name="modalDialogResetButtonLabel"></param>
		/// <returns></returns>
		public TOut ModalDialogResetButtonLabel(string modalDialogResetButtonLabel)
		{
			s.ModalDialogResetButtonLabel = modalDialogResetButtonLabel;
			return this as TOut;
		}

		/// <summary>
		/// feature chooser text
		/// </summary>
		/// <param name="featureChooserText"></param>
		/// <returns></returns>
		public TOut FeatureChooserText(string featureChooserText)
		{
			s.FeatureChooserText = featureChooserText;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog caption button desc
		/// </summary>
		/// <param name="modalDialogCaptionButtonDesc"></param>
		/// <returns></returns>
		public TOut ModalDialogCaptionButtonDesc(string modalDialogCaptionButtonDesc)
		{
			s.ModalDialogCaptionButtonDesc = modalDialogCaptionButtonDesc;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog caption button asc
		/// </summary>
		/// <param name="modalDialogCaptionButtonAsc"></param>
		/// <returns></returns>
		public TOut ModalDialogCaptionButtonAsc(string modalDialogCaptionButtonAsc)
		{
			s.ModalDialogCaptionButtonAsc = modalDialogCaptionButtonAsc;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog button unsort
		/// </summary>
		/// <param name="modalDialogCaptionButtonUnsort"></param>
		/// <returns></returns>
		public TOut ModalDialogCaptionButtonUnsort(string modalDialogCaptionButtonUnsort)
		{
			s.ModalDialogCaptionButtonUnsort = modalDialogCaptionButtonUnsort;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog width
		/// </summary>
		/// <param name="modalDialogWidth"></param>
		/// <returns></returns>
		public TOut ModalDialogWidth(string modalDialogWidth)
		{
			s.ModalDialogWidth = modalDialogWidth;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog height
		/// </summary>
		/// <param name="modalDialogHeight"></param>
		/// <returns></returns>
		public TOut ModalDialogHeight(string modalDialogHeight)
		{
			s.ModalDialogHeight = modalDialogHeight;
			return this as TOut;
		}

		/// <summary>
		/// Specifies time of milliseconds for animation duration to show/hide modal dialog
		/// </summary>
		/// <param name="modalDialogAnimationDuration"></param>
		/// <returns></returns>
		public TOut ModalDialogAnimationDuration(int modalDialogAnimationDuration)
		{
			s.ModalDialogAnimationDuration = modalDialogAnimationDuration;
			return this as TOut;
		}
		/// <summary>
		/// Enables / disables sorting persistence between states
		/// </summary>
		/// <param name="persist"></param>
		/// <returns></returns>
		public TOut Persist(bool persist)
		{
			s.Persist = persist;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridSorting.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public TOut DialogWidget(string dialogWidget)
		{
			s.DialogWidget = dialogWidget;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents">The client events.</param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			s.ClientEvents = clientEvents;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName">Name of the event.</param>
		/// <param name="eventHandler">The event handler.</param>
		/// <returns></returns>
		public TOut AddClientEvent(string eventName, string eventHandler)
		{
			s.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}
		#endregion // Chained Methods


	}
}