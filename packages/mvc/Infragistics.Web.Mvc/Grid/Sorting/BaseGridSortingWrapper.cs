using Infragistics.Web.Mvc.Grid.Sorting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid Sorting object
	/// </summary>
	public abstract class BaseGridSortingWrapper<T, TOut> : LocalizationFeatureWrapper<T, TOut>
		where T : GridSorting, new()
		where TOut : BaseGridSortingWrapper<T, TOut>
	{
		#region Public properties
		/// <summary>
		/// <see cref="GridSorting"/>
		/// </summary>
		public T Sorting
		{
			get
			{
				return this.f;
			}
		}
		#endregion

		#region Chained Methods
        /// <summary>
        /// sorting locale settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public TOut Locale(Action<SortingLocaleBuilder<SortingLocale>> builder)
        {
            var b = new SortingLocaleBuilder<SortingLocale>();
            builder(b);
            this.f.Locale = b.Locale;
            return this as TOut;
        }
		/// <summary>
		/// sorting column settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut ColumnSettings(Action<ColumnSortingSettingBuilder<ColumnSortingSetting>> builder)
		{
			var b = new ColumnSortingSettingBuilder<ColumnSortingSetting>();
			builder(b);
			this.f.ColumnSettings = b.Settings;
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

		/// <summary>
		/// operation type 
		/// <see cref="GridSorting.Type"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		public TOut Type(OpType type)
		{
            this.f.Type = type;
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
            this.f.CaseSensitive = caseSensitive;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.ApplySortedColumnCss"/>
		/// </summary>
		/// <param name="applySortedColumnCss"></param>
		/// <returns></returns>
		public TOut ApplyColumnCss(bool applySortedColumnCss)
		{
            this.f.ApplySortedColumnCss = applySortedColumnCss;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.SortUrlKey"/>
		/// </summary>
		/// <param name="sortUrlKey"></param>
		/// <returns></returns>
		public TOut SortUrlKey(string sortUrlKey)
		{
            this.f.SortUrlKey = sortUrlKey;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.SortUrlKeyAscValue"/>
		/// </summary>
		/// <param name="sortUrlKeyAscValue"></param>
		/// <returns></returns>
		public TOut SortUrlAscValueKey(string sortUrlKeyAscValue)
		{
            this.f.SortUrlKeyAscValue = sortUrlKeyAscValue;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.SortUrlKeyDescValue"/>
		/// </summary>
		/// <param name="sortUrlKeyDescValue"></param>
		/// <returns></returns>
		public TOut SortUrlKeyDescValue(string sortUrlKeyDescValue)
		{
            this.f.SortUrlKeyDescValue = sortUrlKeyDescValue;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.Mode"/>
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public TOut Mode(SortingMode mode)
		{
            this.f.Mode = mode;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSorting.FirstSortDirection"/>
		/// </summary>
		/// <param name="firstSortDirection"></param>
		/// <returns></returns>
		public TOut FirstSortDirection(string firstSortDirection)
		{
            this.f.FirstSortDirection = firstSortDirection;
			return this as TOut;
		}
		/// <summary>
		/// custom sort function(or name of the function as a string) accepting three parameters - the data to be sorted, an array of data source field definitions, and the direction to sort with (optional). The function should return the sorted data array
		/// </summary>
		/// <param name="customSortFunction"></param>
		/// <returns></returns>
		public TOut CustomSortFunction(string customSortFunction)
		{
            this.f.CustomSortFunction = customSortFunction;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridSorting.SortedColumnTooltip"/>
		/// </summary>
		/// <param name="sortedColumnTooltip"></param>
		/// <returns></returns>
		public TOut SortedColumnTooltip(string sortedColumnTooltip)
		{
            this.f.SortedColumnTooltip = sortedColumnTooltip;
			return this as TOut;
		}

		/// <summary>
		///
		/// </summary>
		/// <param name="modalDialogButtonApplyText"></param>
		/// <returns></returns>
		public TOut ModalDialogButtonApplyText(string modalDialogButtonApplyText)
		{
            this.f.ModalDialogButtonApplyText = modalDialogButtonApplyText;
			return this as TOut;
		}

		/// <summary>
		/// Controls containment behavior of multiple sorting dialog.
		/// </summary>
		/// <param name="sortingDialogContainment"></param>
		/// <returns></returns>
		public TOut SortingDialogContainment(string sortingDialogContainment)
		{
            this.f.SortingDialogContainment = sortingDialogContainment;
			return this as TOut;
		}


		/// <summary>
		/// modal dialog sort on click
		/// </summary>
		/// <param name="modalDialogSortOnClick"></param>
		/// <returns></returns>
		public TOut ModalDialogSortOnClick(bool modalDialogSortOnClick)
		{
            this.f.ModalDialogSortOnClick = modalDialogSortOnClick;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog button unsort
		/// </summary>
		/// <param name="modalDialogCaptionButtonUnsort"></param>
		/// <returns></returns>
		public TOut ModalDialogCaptionButtonUnsort(string modalDialogCaptionButtonUnsort)
		{
            this.f.ModalDialogCaptionButtonUnsort = modalDialogCaptionButtonUnsort;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog width
		/// </summary>
		/// <param name="modalDialogWidth"></param>
		/// <returns></returns>
		public TOut ModalDialogWidth(string modalDialogWidth)
		{
            this.f.ModalDialogWidth = modalDialogWidth;
			return this as TOut;
		}

		/// <summary>
		/// modal dialog height
		/// </summary>
		/// <param name="modalDialogHeight"></param>
		/// <returns></returns>
		public TOut ModalDialogHeight(string modalDialogHeight)
		{
            this.f.ModalDialogHeight = modalDialogHeight;
			return this as TOut;
		}

		/// <summary>
		/// Specifies time of milliseconds for animation duration to show/hide modal dialog
		/// </summary>
		/// <param name="modalDialogAnimationDuration"></param>
		/// <returns></returns>
		public TOut ModalDialogAnimationDuration(int modalDialogAnimationDuration)
		{
            this.f.ModalDialogAnimationDuration = modalDialogAnimationDuration;
			return this as TOut;
		}
		/// <summary>
		/// Enables / disables sorting persistence between states
		/// </summary>
		/// <param name="persist"></param>
		/// <returns></returns>
		public TOut Persist(bool persist)
		{
            this.f.Persist = persist;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridSorting.DialogWidget"/>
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
		/// <param name="clientEvents">The client events.</param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
            this.f.ClientEvents = clientEvents;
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
            this.f.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}
		#endregion // Chained Methods


	}
}