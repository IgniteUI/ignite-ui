#region usings
using Infragistics.Web.Mvc.Grid.GroupBy;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc.Framework;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region GridGroupByWrapper
    /// <summary>
    /// wrapper around the GridGroupBy class
    /// </summary>
    public class GridGroupByWrapper : LocalizationFeatureWrapper<GridGroupBy, GridGroupByWrapper>
    {
        #region Reference to the GridGroupBy object
        /// <summary>
        /// <see cref="GridGroupBy"/>
        /// </summary>
        public GridGroupBy GroupBy
        {
            get
            {
                return this.f;
            }
        }
        #endregion //Reference to the GridPaging object

        #region Chained Methods
        #region Locale
        /// <summary>
        /// Summaries locale settings
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridGroupByWrapper Locale(Action<GroupByLocaleBuilder<GroupByLocale>> builder)
        {
            var b = new GroupByLocaleBuilder<GroupByLocale>();
            builder(b);
           this.f.Locale = b.Locale;
            return this;
        }
        #endregion
        #region ColumnSettings
        /// <summary>
        /// sorting column settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridGroupByWrapper ColumnSettings(Action<GroupByColumnSettingBuilder<GroupByColumnSetting>> builder)
        {
            var b = new GroupByColumnSettingBuilder<GroupByColumnSetting>();
            builder(b);
           this.f.ColumnSettings = b.Settings;
            return this;
        }
        #endregion ColumnSettings

        #region InitialExpand
        /// <summary>
        /// 
        /// </summary>
        /// <param name="initialExpand"></param>
        /// <returns></returns>
        public GridGroupByWrapper InitialExpand(bool? initialExpand)
        {
            this.f.InitialExpand = initialExpand;
            return this;
        }
        #endregion // InitialExpand

        #region Inherit
        /// <summary>
        /// 
        /// </summary>
        /// <param name="inherit"></param>
        /// <returns></returns>
        public GridGroupByWrapper Inherit(bool? inherit)
        {
            this.f.Inherit = inherit;
            return this;
        }
        #endregion //Inherit

        #region Type
        /// <summary>
        /// operation type 
        /// <see cref="Gridthis.f.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public GridGroupByWrapper Type(OpType type)
        {
            this.f.Type = type;
            return this;
        }
		#endregion // Type

		#region PagingMode
		/// <summary>
		/// <see cref="Gridthis.f.PagingMode"/>
		/// </summary>
		/// <param name="pagingMode"></param>
		/// <returns></returns>
		public GridGroupByWrapper PagingMode(GroupByPagingMode pagingMode)
		{
			this.f.PagingMode = pagingMode;
			return this;
		} 
		#endregion

		#region Grouped Row Template
		/// <summary>
		/// grouped row text template
		/// </summary>
		/// <param name="groupedRowTextTEmplate"></param>
		/// <returns></returns>
		public GridGroupByWrapper GroupedRowTextTemplate(string groupedRowTextTEmplate)
        {
            this.f.GroupedRowTextTemplate = groupedRowTextTEmplate;
            return this;
        }
        #endregion // Template

        #region EmptyGroupByAreaContent
        /// <summary>
        /// EmptyGroupByAreaContent
        /// </summary>
        /// <param name="emptyGroupByAreaContent"></param>
        /// <returns></returns>
        public GridGroupByWrapper EmptyGroupByAreaContent(string emptyGroupByAreaContent)
        {
            this.f.EmptyGroupByAreaContent = emptyGroupByAreaContent;
            return this;
        }
        #endregion // EmptyGroupByAreaContent

        #region ResultResponseKey
        /// <summary>
        /// ResultResponseKey
        /// </summary>
        /// <param name="resultResponseKey"></param>
        /// <returns></returns>
        public GridGroupByWrapper ResultResponseKey(string resultResponseKey)
        {
            this.f.ResultResponseKey = resultResponseKey;
            return this;
        }
        #endregion // ResultResponseKey

        #region ExpansionIndicatorVisibility
        /// <summary>
        /// ExpansionIndicatorVisibility
        /// </summary>
        /// <param name="expansionIndicatorVisibility"></param>
        /// <returns></returns>
        public GridGroupByWrapper ExpansionIndicatorVisibility(bool? expansionIndicatorVisibility)
        {
            this.f.ExpansionIndicatorVisibility = expansionIndicatorVisibility;
            return this;
        }
        #endregion // ExpansionIndicatorVisibility

        #region GroupByAreaVisibility
        /// <summary>
        /// GroupByAreaVisibility
        /// </summary>
        /// <param name="groupByAreaVisibility"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByAreaVisibility(GroupAreaVisibility? groupByAreaVisibility)
        {
            this.f.GroupByAreaVisibility = groupByAreaVisibility;
            return this;
        }
        #endregion // GroupByAreaVisibility

        #region GroupByLabelWidth
        /// <summary>
        /// GroupByLabelWidth
        /// </summary>
        /// <param name="groupByLabelWidth"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByLabelWidth(string groupByLabelWidth)
        {
            this.f.GroupByLabelWidth = groupByLabelWidth;
            return this;
        }
        #endregion // GroupByLabelWidth

        #region GroupByUrlKey
        /// <summary>
        /// GroupBy URL key encoded in the GET request (when grouping is configured remotely)
        /// </summary>
        /// <param name="urlKey"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByUrlKey(string urlKey)
        {
            this.f.GroupByUrlKey = urlKey;
            return this;
        }
        #endregion //GroupByUrlKey

        #region GroupByUrlKeyAscValue
        /// <summary>
        /// ascending value name in the URL params . ?groupby(col1)=GroupByUrlKeyAscValue
        /// </summary>
        /// <param name="ascValue"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByUrlKeyAscValue(string ascValue)
        {
            this.f.GroupByUrlKeyAscValue = ascValue;
            return this;
        }
        #endregion //GroupByUrlKeyAscValue

        #region GroupByUrlKeyDescValue
        /// <summary>
        /// descending value name in the url params . Example ?groupby(col1)=GroupByUrlKeyDescValue
        /// </summary>
        /// <param name="descValue"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByUrlKeyDescValue(string descValue)
        {
            this.f.GroupByUrlKeyDescValue = descValue;
            return this;
        }
        #endregion //GroupByUrlKeyDescValue

        #region LabelDragHelperOpacity
        /// <summary>
        /// LabelDragHelperOpacity
        /// </summary>
        /// <param name="labelDragHelperOpacity"></param>
        /// <returns></returns>
        public GridGroupByWrapper LabelDragHelperOpacity(double? labelDragHelperOpacity)
        {
            this.f.LabelDragHelperOpacity = labelDragHelperOpacity;
            return this;
        }
        #endregion // LabelDragHelperOpacity

        #region Indentation
        /// <summary>
        /// Indentation
        /// </summary>
        /// <param name="indentation"></param>
        /// <returns></returns>
        public GridGroupByWrapper Indentation(int? indentation)
        {
            this.f.Indentation = indentation;
            return this;
        }
        #endregion // Indentation

        #region DefaultSortingDirection
        /// <summary>
        /// default sort order - asc or desc
        /// </summary>
        /// <param name="defaultSortingDirection"></param>
        /// <returns></returns>
        public GridGroupByWrapper DefaultSortingDirection(string defaultSortingDirection)
        {
            this.f.DefaultSortingDirection = defaultSortingDirection;
            return this;
        }
        #endregion

        #region SummarySettings
        /// <summary>
        /// summary settings
        /// </summary>
        /// <param name="settings"></param>
        /// <returns></returns>
        public GridGroupByWrapper SummarySettings(GroupBySummarySettings settings)
        {
            this.f.SummarySettings = settings;
            return this;
        }
        #endregion // SummarySettings

        #region GroupSummaries
        /// <summary>
        /// Enables/disable default group summaries applied to all columns
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupSummaries(bool enable)
        {
            var gs = new GroupByGroupSummaries(enable);
            this.f.GroupSummaries = gs;
            return this;
        }

        /// <summary>
        /// Explicitly set default group summaries applied to all columns
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupSummaries(Action<GroupByGroupSummariesBuilder<GroupByGroupSummary>> builder)
        {
            var b = new GroupByGroupSummariesBuilder<GroupByGroupSummary>();
            builder(b);

            var gs = new GroupByGroupSummaries(b.GroupSummaries);
            this.f.GroupSummaries = gs;
            return this;
        }
        #endregion // GroupSummaries

		#region GroupSummariesPosition
		/// <summary>
		/// GroupSummariesPosition
		/// </summary>
		/// <param name="groupSummariesPosition"></param>
		/// <returns></returns>
		public GridGroupByWrapper GroupSummariesPosition(GroupSummariesPositionMode? groupSummariesPosition)
		{
			this.f.GroupSummariesPosition = groupSummariesPosition;
			return this;
		}
		#endregion // GroupByAreaVisibility

        #region FeatureChooserText
        /// <summary>
        /// Feature chooser text
        /// </summary>
        /// <param name="featureChooserText"></param>
        /// <returns></returns>
        public GridGroupByWrapper FeatureChooserText(string featureChooserText)
        {
            this.f.FeatureChooserText = featureChooserText;
            return this;
        } 
        #endregion


        #region FeatureChooserTextHide
        /// <summary>
        /// Feature chooser text hide
        /// </summary>
        /// <param name="featureChooserTextHide"></param>
        /// <returns></returns>
        public GridGroupByWrapper FeatureChooserTextHide(string featureChooserTextHide)
        {
            this.f.FeatureChooserTextHide = featureChooserTextHide;
            return this;
        } 
        #endregion

        #region ModalDialogGroupByOnClick
        /// <summary>
        /// Modal Dialog Groupby on click
        /// </summary>
        /// <param name="modalDialogGroupByOnClick"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogGroupByOnClick(bool? modalDialogGroupByOnClick)
        {
            this.f.ModalDialogGroupByOnClick = modalDialogGroupByOnClick;
            return this;
        } 
        #endregion

        /// <summary>
        /// Specifies time in milliseconds for animation duration to show/hide modal dialog
        /// </summary>
        /// <param name="modalDialogAnimationDuration"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogAnimationDuration(int modalDialogAnimationDuration)
        {
            this.f.ModalDialogAnimationDuration = modalDialogAnimationDuration;
            return this;
        } 

		#region EmptyGroupByAreaContentSelectColumns
		/// <summary>
		/// Text of link(on click shows modal dialog with columns which could be group/ungroup by) that will be shown in the GroupBy area when there are no grouped columns
		/// </summary>
		/// <param name="emptyGroupByAreaContentSelectColumns"></param>
		/// <returns></returns>
		public GridGroupByWrapper EmptyGroupByAreaContentSelectColumns(string emptyGroupByAreaContentSelectColumns)
		{
			this.f.EmptyGroupByAreaContentSelectColumns = emptyGroupByAreaContentSelectColumns;
			return this;
		}
		#endregion

        #region ModalDialogDropDownWidth
        /// <summary>
        /// modal dialog drop down width
        /// </summary>
        /// <param name="modalDialogDropDownWidth"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogDropDownWidth(string modalDialogDropDownWidth)
        {
            this.f.ModalDialogDropDownWidth = modalDialogDropDownWidth;
            return this;
        } 
        #endregion

        #region ModalDialogDropDownAreaWidth
        /// <summary>
        /// modal dialog drop down area width
        /// </summary>
        /// <param name="modalDialogDropDownAreaWidth"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogDropDownAreaWidth(string modalDialogDropDownAreaWidth)
        {
            this.f.ModalDialogDropDownAreaWidth = modalDialogDropDownAreaWidth;
            return this;
        } 
        #endregion

        #region ModalDialogWidth
        /// <summary>
        /// modal dialog width
        /// </summary>
        /// <param name="modalDialogWidth"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogWidth(string modalDialogWidth)
        {
            this.f.ModalDialogWidth = modalDialogWidth;
            return this;
        } 
        #endregion

        #region DialogHeight
        /// <summary>
        /// modal dialog height
        /// </summary>
        /// <param name="modalDialogHeight"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogHeight(string modalDialogHeight)
        {
            this.f.ModalDialogHeight = modalDialogHeight;
            return this;
        } 
        #endregion

		/// <summary>
		/// Format grouped column using the formatter set in igGrid.columns[i].formatter or igGrid format
		/// </summary>
		/// <param name="useGridColumnFormatter"></param>
		/// <returns></returns>
		public GridGroupByWrapper UseGridColumnFormatter(bool? useGridColumnFormatter)
		{
			this.f.UseGridColumnFormatter = useGridColumnFormatter;
			return this;
		}
        /// <summary>
        /// Enables / disables groupby persistence between states
        /// </summary>
        /// <param name="persist"></param>
        /// <returns></returns>
        public GridGroupByWrapper Persist(bool? persist)
        {
            this.f.Persist = persist;
            return this;
        }
        /// <summary>
        /// Controls containment behavior for the groupby dialog.
        /// </summary>
        /// <param name="groupByDialogContainment"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByDialogContainment(string groupByDialogContainment)
        {
            this.f.GroupByDialogContainment = groupByDialogContainment;
            return this;
        }
		/// <summary>
		/// <see cref="Gridthis.f.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public GridGroupByWrapper DialogWidget(string dialogWidget)
		{
			this.f.DialogWidget = dialogWidget;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridGroupByWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.f.ClientEvents = clientEvents;
            return this;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns>self</returns>
        public GridGroupByWrapper AddClientEvent(string eventName, string eventHandler)
        {
            this.f.AddClientEvent(eventName, eventHandler);
            return this;
        }
        #endregion
    }
    #endregion //GridGroupByWrapper
}
