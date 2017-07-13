#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridHidingWrapper
    /// <summary>
    /// wrapper around the grid hiding object
    /// </summary>
    public class GridHidingWrapper
    {
        #region Members
        private GridHiding s = new GridHiding();
        #endregion //Members

        #region Chained Methods
        /// <summary>
        /// hiding column settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnSettings(Action<ColumnHidingSettingBuilder> builder)
        {
            var b = new ColumnHidingSettingBuilder();
            builder(b);
            this.s.ColumnSettings = b.Settings;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.HiddenColumnIndicatorHeaderWidth"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public GridHidingWrapper HiddenColumnIndicatorHeaderWidth(int? width)
        {
            s.HiddenColumnIndicatorHeaderWidth = width;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.ColumnChooserWidth"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserWidth(string width)
        {
            s.ColumnChooserWidth = width;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.ColumnChooserHeight"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserHeight(string height)
        {
            s.ColumnChooserHeight = height;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.DropDownAnimationDuration"/>
        /// </summary>
        /// <param name="duration"></param>
        /// <returns></returns>
        public GridHidingWrapper DropDownAnimationDuration(int? duration)
        {
            s.DropDownAnimationDuration = duration;
            return this;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="columnChooserAnimationDuration"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserAnimationDuration(int? columnChooserAnimationDuration)
        {
            s.ColumnChooserAnimationDuration = columnChooserAnimationDuration;
            return this;
        }
        /// <summary>
        /// <see cref="GridHiding.ColumnChooserCaptionText"/>
        /// </summary>
        /// <param name="text"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserCaptionText(string text)
        {
            s.ColumnChooserCaptionText = text;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.ColumnChooserDisplayText"/>
        /// </summary>
        /// <param name="text"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserDisplayText(string text)
        {
            s.ColumnChooserDisplayText = text;
            return this;
        }

        /// <summary>
        /// <see cref="GridHiding.HiddenColumnIndicatorTooltipText"/>
        /// </summary>
        /// <param name="text"></param>
        /// <returns></returns>
        public GridHidingWrapper HiddenColumnIndicatorTooltipText(string text)
        {
            s.HiddenColumnIndicatorTooltipText = text;
            return this;
        }

		/// <summary>
		/// <see cref="GridHiding.ColumnChooserContainment"/>
		/// </summary>
		/// <param name="columnChooserContainment"></param>
		/// <returns></returns>
		public GridHidingWrapper ColumnChooserContainment(string columnChooserContainment)
		{
			s.ColumnChooserContainment = columnChooserContainment;
			return this;
		}

        /// <summary>
        /// <see cref="GridHiding.ColumnHideText"/>
        /// </summary>
        /// <param name="text"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnHideText(string text)
        {
            s.ColumnHideText = text;
            return this;
        }

        /// <summary>
        /// <see cref="GridInheritableFeature.Inherit"/>
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridHidingWrapper Inherit(bool? inherit)
        {
            s.Inherit = inherit;
            return this;
        }

        /// <summary>
        /// column chooser show text
        /// </summary>
        /// <param name="columnChooserShowText"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserShowText(string columnChooserShowText)
        {
            s.ColumnChooserShowText = columnChooserShowText;
            return this;
        }

        /// <summary>
        /// column chooser hide text
        /// </summary>
        /// <param name="columnChooserHideText"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserHideText(string columnChooserHideText)
        {
            s.ColumnChooserHideText = columnChooserHideText;
            return this;
        }

        /// <summary>
        /// column chooser hide on click
        /// </summary>
        /// <param name="columnChooserHideOnClick"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserHideOnClick(bool columnChooserHideOnClick)
        {
            s.ColumnChooserHideOnClick = columnChooserHideOnClick;
            return this;
        }

        /// <summary>
        /// column chooser label reset button
        /// </summary>
        /// <param name="columnChooserResetButtonLabel"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserResetButtonLabel(string columnChooserResetButtonLabel)
        {
            s.ColumnChooserResetButtonLabel = columnChooserResetButtonLabel;
            return this;
        }

        /// <summary>
        /// column chooser button apply label
        /// </summary>
        /// <param name="columnChooserButtonApplyText"></param>
        /// <returns></returns>
        public GridHidingWrapper ColumnChooserButtonApplyText(string columnChooserButtonApplyText)
        {
            s.ColumnChooserButtonApplyText = columnChooserButtonApplyText;
            return this;
        }

        /// <summary>
        /// column chooser button cancel label
        /// </summary>
        /// <param name="columnChooserButtonCancelText"></param>
        /// <returns></returns>
        public GridHidingWrapper columnChooserButtonCancelText(string columnChooserButtonCancelText)
        {
            s.ColumnChooserButtonCancelText = columnChooserButtonCancelText;
            return this;
        }
		/// <summary>
		/// <see cref="GridHiding.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public GridHidingWrapper DialogWidget(string dialogWidget)
		{
			s.DialogWidget = dialogWidget;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridHidingWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            s.ClientEvents = clientEvents;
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
            s.AddClientEvent(eventName, eventHandler);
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
                return this.s;
            }
        }
        #endregion // Reference to GridHiding
    }
    #endregion //GridHidingWrapper
}