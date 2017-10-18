#region usings
using Infragistics.Web.Mvc.Grid.Hiding;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc.Framework;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridHidingWrapper
    /// <summary>
    /// wrapper around the grid hiding object
    /// </summary>
    public class GridHidingWrapper : LocalizationFeatureWrapper<GridHiding, GridHidingWrapper>
    {
        #region Chained Methods
        /// <summary>
        /// locale settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridHidingWrapper Locale(Action<HidingLocaleBuilder<HidingLocale>> builder)
        {
            var b = new HidingLocaleBuilder<HidingLocale>();
            builder(b);
            this.f.Locale = b.Locale;
            return this;
        }
        /// <summary>
        /// hiding column settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnSettings(Action<ColumnHidingSettingBuilder> builder)
        {
            var b = new ColumnHidingSettingBuilder();
            builder(b);
            this.f.ColumnSettings = b.Settings;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.HiddenColumnIndicatorHeaderWidth"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public GridHidingWrapper HiddenColumnIndicatorHeaderWidth(int? width)
        {
            this.f.HiddenColumnIndicatorHeaderWidth = width;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.ColumnChooserWidth"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserWidth(string width)
        {
            this.f.ColumnChooserWidth = width;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.ColumnChooserHeight"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserHeight(string height)
        {
            this.f.ColumnChooserHeight = height;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.DropDownAnimationDuration"/>
        /// </summary>
        /// <param name="duration"></param>
        /// <returns></returns>
        public GridHidingWrapper DropDownAnimationDuration(int? duration)
        {
            this.f.DropDownAnimationDuration = duration;
            return this;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="columnChooserAnimationDuration"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserAnimationDuration(int? columnChooserAnimationDuration)
        {
            this.f.ColumnChooserAnimationDuration = columnChooserAnimationDuration;
            return this;
        }

		/// <summary>
		/// <see cref="GridHiding.ColumnChooserContainment"/>
		/// </summary>
		/// <param name="columnChooserContainment"></param>
		/// <returns></returns>
		public GridHidingWrapper ColumnChooserContainment(string columnChooserContainment)
		{
            this.f.ColumnChooserContainment = columnChooserContainment;
			return this;
		}

        /// <summary>
        /// <see cref="GridInheritableFeature.Inherit"/>
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridHidingWrapper Inherit(bool? inherit)
        {
            this.f.Inherit = inherit;
            return this;
        }

        /// <summary>
        /// column chooser hide on click
        /// </summary>
        /// <param name="columnChooserHideOnClick"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserHideOnClick(bool columnChooserHideOnClick)
        {
            this.f.ColumnChooserHideOnClick = columnChooserHideOnClick;
            return this;
        }

		/// <summary>
		/// <see cref="GridHiding.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public GridHidingWrapper DialogWidget(string dialogWidget)
		{
            this.f.DialogWidget = dialogWidget;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridHidingWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.f.ClientEvents = clientEvents;
            return this;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns></returns>
        public GridHidingWrapper AddClientEvent(string eventName, string eventHandler)
        {
            this.f.AddClientEvent(eventName, eventHandler);
            return this;
        }
        #endregion // Chained Methods

        #region Reference to GridHiding
        /// <summary>
        /// <see cref="GridHiding"/>
        /// </summary>
        public GridHiding Hiding
        {
            get
            {
                return this.f;
            }
        }
        #endregion // Reference to GridHiding
    }
    #endregion //GridHidingWrapper
}