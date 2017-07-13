#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region GridGroupByWrapper
    /// <summary>
    /// wrapper around the GridGroupBy class
    /// </summary>
    public class GridGroupByWrapper
    {
        #region Members
        private GridGroupBy groupBy = new GridGroupBy();
        #endregion //Members

        #region Reference to the GridGroupBy object
        /// <summary>
        /// <see cref="GridGroupBy"/>
        /// </summary>
        public GridGroupBy GroupBy
        {
            get
            {
                return this.groupBy;
            }
        }
        #endregion //Reference to the GridPaging object

        #region Chained Methods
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
            this.groupBy.ColumnSettings = b.Settings;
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
            groupBy.InitialExpand = initialExpand;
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
            groupBy.Inherit = inherit;
            return this;
        }
        #endregion //Inherit

        #region Type
        /// <summary>
        /// operation type 
        /// <see cref="GridGroupBy.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
        public GridGroupByWrapper Type(OpType type)
        {
            groupBy.Type = type;
            return this;
        }
		#endregion // Type

		#region PagingMode
		/// <summary>
		/// <see cref="GridGroupBy.PagingMode"/>
		/// </summary>
		/// <param name="pagingMode"></param>
		/// <returns></returns>
		public GridGroupByWrapper PagingMode(GroupByPagingMode pagingMode)
		{
			groupBy.PagingMode = pagingMode;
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
            groupBy.GroupedRowTextTemplate = groupedRowTextTEmplate;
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
            groupBy.EmptyGroupByAreaContent = emptyGroupByAreaContent;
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
            groupBy.ResultResponseKey = resultResponseKey;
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
            groupBy.ExpansionIndicatorVisibility = expansionIndicatorVisibility;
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
            groupBy.GroupByAreaVisibility = groupByAreaVisibility;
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
            groupBy.GroupByLabelWidth = groupByLabelWidth;
            return this;
        }
        #endregion // GroupByLabelWidth

        #region ExpandTooltip
        /// <summary>
        /// expand tooltip for groups expansion indicator
        /// </summary>
        /// <param name="tooltip"></param>
        /// <returns></returns>
        public GridGroupByWrapper ExpandTooltip(string tooltip)
        {
            groupBy.ExpandTooltip = tooltip;
            return this;
        }
        #endregion // ExpandTooltip

        #region CollapseTooltip
        /// <summary>
        /// collapse tooltip for groups expansion indicator
        /// </summary>
        /// <param name="tooltip"></param>
        /// <returns></returns>
        public GridGroupByWrapper CollapseTooltip(string tooltip)
        {
            groupBy.CollapseTooltip = tooltip;
            return this;
        }
        #endregion // CollapseTooltip 

        #region RemoveButtonTooltip
        /// <summary>
        /// remove button tooltip for grouped column labels
        /// </summary>
        /// <param name="tooltip"></param>
        /// <returns></returns>
        public GridGroupByWrapper RemoveButtonTooltip(string tooltip)
        {
            groupBy.RemoveButtonTooltip = tooltip;
            return this;
        }
        #endregion //RemoveButtonTooltip

        #region GroupByUrlKey
        /// <summary>
        /// GroupBy URL key encoded in the GET request (when grouping is configured remotely)
        /// </summary>
        /// <param name="urlKey"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByUrlKey(string urlKey)
        {
            groupBy.GroupByUrlKey = urlKey;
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
            groupBy.GroupByUrlKeyAscValue = ascValue;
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
            groupBy.GroupByUrlKeyDescValue = descValue;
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
            groupBy.LabelDragHelperOpacity = labelDragHelperOpacity;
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
            groupBy.Indentation = indentation;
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
            groupBy.DefaultSortingDirection = defaultSortingDirection;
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
            groupBy.SummarySettings = settings;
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
            groupBy.GroupSummaries = gs;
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
            groupBy.GroupSummaries = gs;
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
			groupBy.GroupSummariesPosition = groupSummariesPosition;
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
            groupBy.FeatureChooserText = featureChooserText;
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
            groupBy.FeatureChooserTextHide = featureChooserTextHide;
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
            groupBy.ModalDialogGroupByOnClick = modalDialogGroupByOnClick;
            return this;
        } 
        #endregion

        #region ModalDialogGroupByButtonText
        /// <summary>
        /// modal dialog group by button text
        /// </summary>
        /// <param name="modalDialogGroupByButtonText"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogGroupByButtonText(string modalDialogGroupByButtonText)
        {
            groupBy.ModalDialogGroupByButtonText = modalDialogGroupByButtonText;
            return this;
        } 
        #endregion

        #region ModalDialogCaptionButtonDesc
        /// <summary>
        /// modal dialog caption button desc
        /// </summary>
        /// <param name="modalDialogCaptionButtonDesc"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogCaptionButtonDesc(string modalDialogCaptionButtonDesc)
        {
            groupBy.ModalDialogCaptionButtonDesc = modalDialogCaptionButtonDesc;
            return this;
        } 
        #endregion

        #region ModalDialogCaptionButtonAsc
        /// <summary>
        /// modal dialog caption button asc
        /// </summary>
        /// <param name="modalDialogCaptionButtonAsc"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogCaptionButtonAsc(string modalDialogCaptionButtonAsc)
        {
            groupBy.ModalDialogCaptionButtonAsc = modalDialogCaptionButtonAsc;
            return this;
        } 
        #endregion

        #region ModalDialogCaptionButtonUngroup
        /// <summary>
        /// modal dialog caption dialog button ungroup
        /// </summary>
        /// <param name="modalDialogCaptionButtonUngroup"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogCaptionButtonUngroup(string modalDialogCaptionButtonUngroup)
        {
            groupBy.ModalDialogCaptionButtonUngroup = modalDialogCaptionButtonUngroup;
            return this;
        } 
        #endregion

        #region ModalDialogCaptionText
        /// <summary>
        /// modal dialog caption text
        /// </summary>
        /// <param name="modalDialogCaptionText"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogCaptionText(string modalDialogCaptionText)
        {
            groupBy.ModalDialogCaptionText = modalDialogCaptionText;
            return this;
        } 
        #endregion

        #region ModalDialogDropDownLabel
        /// <summary>
        /// modal dialog dropdown label
        /// </summary>
        /// <param name="modalDialogDropDownLabel"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogDropDownLabel(string modalDialogDropDownLabel)
        {
            groupBy.ModalDialogDropDownLabel = modalDialogDropDownLabel;
            return this;
        } 
        #endregion

        #region ModalDialogRootLevelHierarchicalGrid
        /// <summary>
        /// modal dialog text for root level of hierarchical layout grid
        /// </summary>
        /// <param name="modalDialogRootLevelHierarchicalGrid"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogRootLevelHierarchicalGrid(string modalDialogRootLevelHierarchicalGrid)
        {
            groupBy.ModalDialogRootLevelHierarchicalGrid = modalDialogRootLevelHierarchicalGrid;
            return this;
        } 
        #endregion

        #region ModalDialogDropDownButtonCaption
        /// <summary>
        /// modal dialog drop down button caption
        /// </summary>
        /// <param name="modalDialogDropDownButtonCaption"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogDropDownButtonCaption(string modalDialogDropDownButtonCaption)
        {
            groupBy.ModalDialogDropDownButtonCaption = modalDialogDropDownButtonCaption;
            return this;
        } 
        #endregion

        #region ModalDialogClearAllButtonLabel
        /// <summary>
        /// modal dialog clear all button caption
        /// </summary>
        /// <param name="modalDialogClearAllButtonLabel"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogClearAllButtonLabel(string modalDialogClearAllButtonLabel)
        {
            groupBy.ModalDialogClearAllButtonLabel = modalDialogClearAllButtonLabel;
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
            groupBy.ModalDialogAnimationDuration = modalDialogAnimationDuration;
            return this;
        } 

        #region EmptyGroupByAreaContentSelectColumnsCaption
        /// <summary>
        /// drop down groupby area label of link for showing modal dialog
        /// </summary>
        /// <param name="emptyGroupByAreaContentSelectColumnsCaption"></param>
        /// <returns></returns>
        public GridGroupByWrapper EmptyGroupByAreaContentSelectColumnsCaption(string emptyGroupByAreaContentSelectColumnsCaption)
        {
            groupBy.EmptyGroupByAreaContentSelectColumnsCaption = emptyGroupByAreaContentSelectColumnsCaption;
            return this;
        } 
        #endregion

		#region EmptyGroupByAreaContentSelectColumns
		/// <summary>
		/// Text of link(on click shows modal dialog with columns which could be group/ungroup by) that will be shown in the GroupBy area when there are no grouped columns
		/// </summary>
		/// <param name="emptyGroupByAreaContentSelectColumns"></param>
		/// <returns></returns>
		public GridGroupByWrapper EmptyGroupByAreaContentSelectColumns(string emptyGroupByAreaContentSelectColumns)
		{
			groupBy.EmptyGroupByAreaContentSelectColumns = emptyGroupByAreaContentSelectColumns;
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
            groupBy.ModalDialogDropDownWidth = modalDialogDropDownWidth;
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
            groupBy.ModalDialogDropDownAreaWidth = modalDialogDropDownAreaWidth;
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
            groupBy.ModalDialogWidth = modalDialogWidth;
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
            groupBy.ModalDialogHeight = modalDialogHeight;
            return this;
        } 
        #endregion

        /// <summary>
        /// modal dialog button apply text
        /// </summary>
        /// <param name="modalDialogButtonApplyText"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogButtonApplyText(string modalDialogButtonApplyText)
        {
            groupBy.ModalDialogButtonApplyText = modalDialogButtonApplyText;
            return this;
        }

        /// <summary>
        /// modal dialog button cancel text
        /// </summary>
        /// <param name="modalDialogButtonCancelText"></param>
        /// <returns></returns>
        public GridGroupByWrapper ModalDialogButtonCancelText(string modalDialogButtonCancelText)
        {
            groupBy.ModalDialogButtonCancelText = modalDialogButtonCancelText;
            return this;
        }

		/// <summary>
		/// Format grouped column using the formatter set in igGrid.columns[i].formatter or igGrid format
		/// </summary>
		/// <param name="useGridColumnFormatter"></param>
		/// <returns></returns>
		public GridGroupByWrapper UseGridColumnFormatter(bool? useGridColumnFormatter)
		{
			groupBy.UseGridColumnFormatter = useGridColumnFormatter;
			return this;
		}
        /// <summary>
        /// Enables / disables groupby persistence between states
        /// </summary>
        /// <param name="persist"></param>
        /// <returns></returns>
        public GridGroupByWrapper Persist(bool? persist)
        {
            groupBy.Persist = persist;
            return this;
        }
        /// <summary>
        /// Controls containment behavior for the groupby dialog.
        /// </summary>
        /// <param name="groupByDialogContainment"></param>
        /// <returns></returns>
        public GridGroupByWrapper GroupByDialogContainment(string groupByDialogContainment)
        {
            groupBy.GroupByDialogContainment = groupByDialogContainment;
            return this;
        }
		/// <summary>
		/// <see cref="GridGroupBy.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public GridGroupByWrapper DialogWidget(string dialogWidget)
		{
			groupBy.DialogWidget = dialogWidget;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridGroupByWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            groupBy.ClientEvents = clientEvents;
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
            groupBy.AddClientEvent(eventName, eventHandler);
            return this;
        }
        #endregion
    }
    #endregion //GridGroupByWrapper
}
