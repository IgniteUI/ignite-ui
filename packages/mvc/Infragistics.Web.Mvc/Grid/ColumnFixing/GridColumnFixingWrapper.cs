#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridColumnFixingWrapper
    /// <summary>
    /// wrapper around the grid ColumnFixing object
    /// </summary>
    public class GridColumnFixingWrapper
    {
        #region Members
        private GridColumnFixing s = new GridColumnFixing();
        #endregion //Members

        #region Chained Methods
        /// <summary>
		/// <see cref="GridColumnFixing.ColumnSettings"/>
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper ColumnSettings(Action<ColumnFixingSettingBuilder<ColumnFixingSetting>> builder)
        {
            var b = new ColumnFixingSettingBuilder<ColumnFixingSetting>();
            builder(b);
            this.s.ColumnSettings = b.Settings;
            return this;
        }
        /// <summary>
        /// Specifies altering text on column fixing header icon when column is not fixed
        /// </summary>
        /// <param name="headerFixButtonText"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper HeaderFixButtonText(string headerFixButtonText)
        {
            s.HeaderFixButtonText = headerFixButtonText;
            return this;
        }
        /// <summary>
        /// Specifies altering text on column fixing header icon when column is fixed
        /// </summary>
        /// <param name="headerUnfixButtonText"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper HeaderUnfixButtonText(string headerUnfixButtonText)
        {
            s.HeaderUnfixButtonText = headerUnfixButtonText;
            return this;
        }
        /// <summary>
        /// option to show column fixing buttons in header cells
        /// </summary>
        /// <param name="showFixButtons"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper ShowFixButtons(bool? showFixButtons)
        {
            s.ShowFixButtons = showFixButtons;
            return this;
        }
        /// <summary>
        /// option enable syncing heights of rows between fixed/unfixed rows
        /// </summary>
        /// <param name="syncRowHeights"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper SyncRowHeights(bool? syncRowHeights)
        {
            s.SyncRowHeights = syncRowHeights;
            return this;
        }
        /// <summary>
        /// option to configure scroll delta when scrolling with mouse wheel or keyboard in fixed columns area
        /// </summary>
        /// <param name="scrollDelta"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper ScrollDelta(int? scrollDelta)
        {
            s.ScrollDelta = scrollDelta;
            return this;
        }
        /// <summary>
        /// configure on which side to render fixed area
        /// </summary>
        /// <param name="fixingDirection"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper FixingDirection(ColumnFixingDirection? fixingDirection)
        {
            s.FixingDirection = fixingDirection;
            return this;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper ClientEvents(Dictionary<string, string> clientEvents)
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
        public GridColumnFixingWrapper AddClientEvent(string eventName, string eventHandler)
        {
            s.AddClientEvent(eventName, eventHandler);
            return this;
        }
        /// <summary>
        /// Feature chooser text of the fixed column
        /// </summary>
        /// <param name="featureChooserTextFixedColumn"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper FeatureChooserTextFixedColumn(string featureChooserTextFixedColumn)
        {
            s.FeatureChooserTextFixedColumn = featureChooserTextFixedColumn;
            return this;
        }
        /// <summary>
        /// Feature chooser text of the unfixed column
        /// </summary>
        /// <param name="featureChooserTextUnfixedColumn"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper FeatureChooserTextUnfixedColumn(string featureChooserTextUnfixedColumn)
        {
            s.FeatureChooserTextUnfixedColumn = featureChooserTextUnfixedColumn;
            return this;
        }
        /// <summary>
        /// Minimal visible area for unfixed columns. For instance if you fix a column(or columns) and the width of the fixed columns is such that the width of visible are of unfixed columns is less than this option then fixing will be canceled
        /// </summary>
        /// <param name="minimalVisibleAreaWidth"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper MinimalVisibleAreaWidth(string minimalVisibleAreaWidth)
        {
            s.MinimalVisibleAreaWidth = minimalVisibleAreaWidth;
            return this;
        }
        /// <summary>
        /// Specify initial fixing of non data columns(like specific rowSelectors columns on the left side of the grid) when fixingDirection is left
        /// </summary>
        /// <param name="fixNondataColumns"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper FixNondataColumns(bool? fixNondataColumns)
        {
            s.FixNondataColumns = fixNondataColumns;
            return this;
        }
		#endregion // Chained Methods

        #region Reference to GridColumnFixing
        /// <summary>
        /// <see cref="GridColumnFixing"/>
        /// </summary>
        public GridColumnFixing ColumnFixing
        {
            get
            {
                return this.s;
            }
        }
        #endregion // Reference to GridColumnFixing

        /// <summary>
        /// 
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridColumnFixingWrapper Inherit(bool? inherit)
        {
            s.Inherit = inherit;
            return this;
        }

    }
    #endregion //GridColumnFixingWrapper
}