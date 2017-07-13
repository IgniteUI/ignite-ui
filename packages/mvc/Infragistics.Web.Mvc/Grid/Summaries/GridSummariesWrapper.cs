#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridSummariesWrapper
    /// <summary>
    /// wrapper around the grid Summaries object
    /// </summary>
    public class GridSummariesWrapper
    {
        #region Members
        private GridSummaries s = new GridSummaries();
        #endregion //Members

        #region Chained Methods
        /// <summary>
        /// Summaries column settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridSummariesWrapper ColumnSettings(Action<ColumnSummariesSettingBuilder<ColumnSummariesSetting>> builder)
        {
            var b = new ColumnSummariesSettingBuilder<ColumnSummariesSetting>();
            builder(b);
            this.s.ColumnSettings = b.Settings;
            return this;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridSummariesWrapper Inherit(bool? inherit)
        {
            s.Inherit = inherit;
            return this;
        }

        /// <summary>
        /// operation type 
        /// <see cref="GridSummaries.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public GridSummariesWrapper Type(OpType type)
        {
            s.Type = type;
            return this;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="dialogButtonOKText"></param>
        /// <returns></returns>
        public GridSummariesWrapper DialogButtonOKText(string dialogButtonOKText)
        {
            s.DialogButtonOKText = dialogButtonOKText;
            return this;
        }
        
        /// <summary>
        /// 
        /// </summary>
        /// <param name="dialogButtonCancelText"></param>
        /// <returns></returns>
        public GridSummariesWrapper DialogButtonCancelText(string dialogButtonCancelText)
        {
            s.DialogButtonCancelText = dialogButtonCancelText;
            return this;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="calculateRenderMode"></param>
        /// <returns></returns>
        public GridSummariesWrapper CalculateRenderMode(SummaryCalculateRenderMode calculateRenderMode)
        {
            s.CalculateRenderMode = calculateRenderMode;
            return this;
        }
        
        /// <summary>
        /// Text for summaries feature in the feature chooser
        /// </summary>
        /// <param name="featureChooserText"></param>
        /// <returns></returns>
        public GridSummariesWrapper FeatureChooserText(string featureChooserText)
        {
            s.FeatureChooserText = featureChooserText;
            return this;
        }
        
        /// <summary>
        /// set compact rendering mode
        /// </summary>
        /// <param name="compactRenderingMode"></param>
        /// <returns></returns>
        public GridSummariesWrapper CompactRenderingMode(SummaryCompactRenderingMode compactRenderingMode)
        {
            s.CompactRenderingMode = compactRenderingMode;
            return this;
        }

        /// <summary>
		/// Show header button icon in the header cell. On click - shows/hides summaries. If false then summary icon should not be shown in the feature chooser(if shown).
        /// </summary>
        /// <param name="showSummariesButton"></param>
        /// <returns></returns>
        public GridSummariesWrapper ShowSummariesButton(bool showSummariesButton)
        {
            s.ShowSummariesButton = showSummariesButton;
            return this;
        }
        
        /// <summary>
        /// Sets summaries response key - used to get information from response
        /// </summary>
        /// <param name="summariesResponseKey"></param>
        /// <returns></returns>
        public GridSummariesWrapper SummariesResponseKey(string summariesResponseKey)
        {
            s.SummariesResponseKey = summariesResponseKey;
            return this;
        }
        
        /// <summary>
        /// Sets summaries expression URL key
        /// </summary>
        /// <param name="summaryExprUrlKey"></param>
        /// <returns></returns>
        public GridSummariesWrapper SummaryExprUrlKey(string summaryExprUrlKey)
        {
            s.SummaryExprUrlKey = summaryExprUrlKey;
            return this;
        }
        
        /// <summary>
        /// Sets custom client function to process response
        /// </summary>
        /// <param name="calleeProcessResponse"></param>
        /// <returns></returns>
        public GridSummariesWrapper Callee(string calleeProcessResponse)
        {
            s.Callee = calleeProcessResponse;
            return this;
        }
        
        /// <summary>
        /// Sets the height for column summaries dropdown dialog
        /// </summary>
        /// <param name="columnSummariesDialogHeight"></param>
        /// <returns></returns>
        public GridSummariesWrapper DropDownHeight(string columnSummariesDialogHeight)
        {
            s.DropDownHeight = columnSummariesDialogHeight;
            return this;
        }
        
        /// <summary>
        /// Sets the width for column summaries dropdown dialog
        /// </summary>
        /// <param name="columnSummariesDialogWidth"></param>
        /// <returns></returns>
        public GridSummariesWrapper DropDownWidth(string columnSummariesDialogWidth)
        {
            s.DropDownWidth = columnSummariesDialogWidth;
            return this;
        }
        
        /// <summary>
        /// Show for each cell in summaries dropdown button or not
        /// </summary>
        /// <param name="showDropDownButton"></param>
        /// <returns></returns>
        public GridSummariesWrapper ShowDropDownButton(bool showDropDownButton)
        {
            s.ShowDropDownButton = showDropDownButton;
            return this;
        }

        /// <summary>
        /// Determines when the summary values are calculated
        /// </summary>
        /// <param name="summaryExecution"></param>
        /// <returns></returns>
        public GridSummariesWrapper SummaryExecution(SummaryExecutionMode summaryExecution)
        {
            s.SummaryExecution = summaryExecution;
            return this;
        }
        /// <summary>
        /// Sets duration for the dropdown animation in milliseconds
        /// </summary>
        /// <param name="dropDownDialogAnimationDuration"></param>
        /// <returns></returns>
        public GridSummariesWrapper DropDownDialogAnimationDuration(int dropDownDialogAnimationDuration)
        {
            s.DropDownDialogAnimationDuration = dropDownDialogAnimationDuration;
            return this;
        }


        /// <summary>
        /// Sets empty text for summaries
        /// </summary>
        /// <param name="emptyCellText"></param>
        /// <returns></returns>
        public GridSummariesWrapper EmptyCellText(string emptyCellText)
        {
            s.EmptyCellText = emptyCellText;
            return this;
        }

        /// <summary>
        /// Sets tooltip text for header cell button
        /// </summary>
        /// <param name="summariesHeaderButtonTooltip"></param>
        /// <returns></returns>
        public GridSummariesWrapper SummariesHeaderButtonTooltip(string summariesHeaderButtonTooltip)
        {
            s.SummariesHeaderButtonTooltip = summariesHeaderButtonTooltip;
            return this;
        }
        
        /// <summary>
        /// Sets template how to be shown summaries result
        /// </summary>
        /// <param name="resultTemplate"></param>
        /// <returns></returns>
        public GridSummariesWrapper ResultTemplate(string resultTemplate)
        {
            s.ResultTemplate = resultTemplate;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents">The client events.</param>
        /// <returns></returns>
        public GridSummariesWrapper ClientEvents(Dictionary<string, string> clientEvents)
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
        public GridSummariesWrapper AddClientEvent(string eventName, string eventHandler)
        {
            s.AddClientEvent(eventName, eventHandler);
            return this;
        }
		/// <summary>
		/// a reference or name of a javascript function - renders summary cell in grid footer.(if not set it is used default render function) It takes 3 parameters - methodName(summary method), columnKey, data(summary data which should be rendered)
		/// </summary>
		/// <param name="renderSummaryCellFunc"></param>
		/// <returns></returns>
		public GridSummariesWrapper RenderSummaryCellFunc(string renderSummaryCellFunc)
		{
			s.RenderSummaryCellFunc = renderSummaryCellFunc;
			return this;
		}
        #endregion // Chained Methods

        #region Reference to GridSummaries
        /// <summary>
        /// <see cref="GridSummaries"/>
        /// </summary>
        public GridSummaries Summaries
        {
            get
            {
                return this.s;
            }
        }
        #endregion // Reference to GridSummaries
    }
    #endregion //GridSummariesWrapper
}