#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridTooltipsWrapper
    /// <summary>
    /// wrapper around the grid tooltips object
    /// </summary>
    public class GridTooltipsWrapper
    {
        #region Members
        private GridTooltips s = new GridTooltips();
        #endregion //Members

        #region Chained Methods
        /// <summary>
        /// tooltips column settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridTooltipsWrapper ColumnSettings(Action<ColumnTooltipsSettingBuilder<ColumnTooltipsSetting>> builder)
        {
            var b = new ColumnTooltipsSettingBuilder<ColumnTooltipsSetting>();
            builder(b);
            this.s.ColumnSettings = b.Settings;
            return this;
        }

        /// <summary>
        /// <see cref="GridTooltips.Visibility"/>
        /// </summary>
        /// <param name="visibility"></param>
        /// <returns></returns>
        public GridTooltipsWrapper Visibility(TooltipsVisibility? visibility)
        {
            s.Visibility = visibility;
            return this;
        }

        /// <summary>
        /// <see cref="GridTooltips.Style"/>
        /// </summary>
        /// <param name="style"></param>
        /// <returns></returns>
        public GridTooltipsWrapper Style(TooltipsStyle? style)
        {
            s.Style = style;
            return this;
        }

        /// <summary>
        /// <see cref="GridTooltips.ShowDelay"/>
        /// </summary>
        /// <param name="showDelay"></param>
        /// <returns></returns>
        public GridTooltipsWrapper ShowDelay(int? showDelay)
        {
            s.ShowDelay = showDelay;
            return this;
        }

        /// <summary>
        /// <see cref="GridTooltips.HideDelay"/>
        /// </summary>
        /// <param name="hideDelay"></param>
        /// <returns></returns>
        public GridTooltipsWrapper HideDelay(int? hideDelay)
        {
            s.HideDelay = hideDelay;
            return this;
        }

        /// <summary>
        /// <see cref="GridTooltips.FadeTimespan"/>
        /// </summary>
        /// <param name="fadeTimespan"></param>
        /// <returns></returns>
        public GridTooltipsWrapper FadeTimespan(int? fadeTimespan)
        {
            s.FadeTimespan = fadeTimespan;
            return this;
        }

        /// <summary>
        /// <see cref="GridTooltips.CursorLeftOffset"/>
        /// </summary>
        /// <param name="cursorLeftOffset"></param>
        /// <returns></returns>
        public GridTooltipsWrapper CursorLeftOffset(int? cursorLeftOffset)
        {
            s.CursorLeftOffset = cursorLeftOffset;
            return this;
        }

        /// <summary>
        /// <see cref="GridTooltips.CursorTopOffset"/>
        /// </summary>
        /// <param name="cursorTopOffset"></param>
        /// <returns></returns>
        public GridTooltipsWrapper CursorTopOffset(int? cursorTopOffset)
        {
            s.CursorTopOffset = cursorTopOffset;
            return this;
        }

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridTooltipsWrapper ClientEvents(Dictionary<string, string> clientEvents)
		{
			s.ClientEvents = clientEvents;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="eventHandler"></param>
		/// <returns></returns>
		public GridTooltipsWrapper AddClientEvent(string eventName, string eventHandler)
		{
			s.AddClientEvent(eventName, eventHandler);
			return this;
		}
        #endregion // Chained Methods

        #region Reference to GridTooltips
        /// <summary>
        /// <see cref="GridTooltips"/>
        /// </summary>
        public GridTooltips Tooltips
        {
            get
            {
                return this.s;
            }
        }
        #endregion // Reference to GridTooltips

        /// <summary>
        /// 
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridTooltipsWrapper Inherit(bool? inherit)
        {
            s.Inherit = inherit;
            return this;
        }

    }
    #endregion //GridTooltipsWrapper
}