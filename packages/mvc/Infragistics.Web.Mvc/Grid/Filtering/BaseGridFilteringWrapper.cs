using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
		/// <summary>
		/// wrapper around the grid Filtering object
		/// </summary>
		public abstract class BaseGridFilteringWrapper<T, TOut>
		where T : GridFiltering, new()
		where TOut : BaseGridFilteringWrapper<T, TOut>
		{
			//#region Members
			internal T f = new T();
			//#endregion // Members

			#region Public properties
			/// <summary>
			/// a reference to the model where all configurations are set as properties
			/// </summary>
			public T Filtering
			{
				get
				{
					return this.f;
				}
			}
			#endregion



			#region Chained methods
			/// <summary>
			/// <see cref="GridFiltering.ColumnSettings"/>
			/// </summary>
			/// <param name="builder"></param>
			/// <returns></returns>
			public TOut ColumnSettings(Action<ColumnFilteringSettingBuilder<ColumnFilteringSetting>> builder)
			{
				var b = new ColumnFilteringSettingBuilder<ColumnFilteringSetting>();
				builder(b);
				this.f.ColumnSettings = b.Settings;
				return this as TOut;
			}

            /// <summary>
            /// <see cref="GridFiltering.Labels"/>
            /// </summary>
            /// <param name="builder"></param>
            /// <returns></returns>
            public TOut Labels(Action<Infragistics.Web.Mvc.Grid.Filtering.ColumnFilteringLabelsBuilder<Infragistics.Web.Mvc.Grid.Filtering.ColumnFilteringLabels>> builder)
            {
                var b = new Infragistics.Web.Mvc.Grid.Filtering.ColumnFilteringLabelsBuilder<Infragistics.Web.Mvc.Grid.Filtering.ColumnFilteringLabels>();
                builder(b);
                this.f.Labels = b.Labels;
                return this as TOut; 
            }

			/// <summary>
			/// <see cref="GridFiltering.FilterExprUrlKey"/>
			/// </summary>
			/// <param name="key"></param>
			/// <returns></returns>
			public TOut FilterExprUrlKey(string key)
			{
				f.FilterExprUrlKey = key;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.CaseSensitive"/>
			/// </summary>
			/// <param name="caseSensitive"></param>
			/// <returns></returns>
			public TOut CaseSensitive(bool caseSensitive)
			{
				f.CaseSensitive = caseSensitive;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDropDownAnimations"/>
			/// </summary>
			/// <param name="filterDropDownAnimations"></param>
			/// <returns></returns>
			public TOut FilterDropDownAnimations(AnimationType filterDropDownAnimations)
			{
				f.FilterDropDownAnimations = filterDropDownAnimations;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDropDownAnimationDuration"/>
			/// </summary>
			/// <param name="duration"></param>
			/// <returns></returns>
			public TOut FilterDropDownAnimationDuration(int duration)
			{
				f.FilterDropDownAnimationDuration = duration;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDropDownWidth"/>
			/// </summary>
			/// <param name="width"></param>
			/// <returns></returns>
			public TOut FilterDropDownWidth(string width)
			{
				f.FilterDropDownWidth = width;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDropDownHeight"/>
			/// </summary>
			/// <param name="height"></param>
			/// <returns></returns>
			public TOut FilterDropDownHeight(string height)
			{
				f.FilterDropDownHeight = height;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDropDownItemIcons"/>
			/// </summary>
			/// <param name="filterDropDownItemIcons"></param>
			/// <returns></returns>
			public TOut FilterDropDownItemIcons(bool filterDropDownItemIcons)
			{
				f.FilterDropDownItemIcons = filterDropDownItemIcons;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.Type"/>
			/// </summary>
			/// <param name="type"></param>
			/// <returns></returns>
			public TOut Type(OpType type)
			{
				f.Type = type;
				return this as TOut;
			}

			/// <summary>
			/// 
			/// </summary>
			/// <param name="inherit"></param>
			/// <returns></returns>
			public TOut Inherit(bool? inherit)
			{
				f.Inherit = inherit;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDelay"/>
			/// </summary>
			/// <param name="delay"></param>
			/// <returns></returns>
			public TOut FilterDelay(int delay)
			{
				f.FilterDelay = delay;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.Mode"/>
			/// </summary>
			/// <param name="mode"></param>
			/// <returns></returns>
			public TOut Mode(FilterMode mode)
			{
				f.Mode = mode;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDialogWidth"/>
			/// </summary>
			/// <param name="filterDialogWidth"></param>
			/// <returns></returns>
			public TOut FilterDialogWidth(string filterDialogWidth)
			{
				f.FilterDialogWidth = filterDialogWidth;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogMaxFilterCount"/>
			/// </summary>
			/// <param name="filterDialogMaxFilterCount"></param>
			/// <returns></returns>
			public TOut FilterDialogMaxFilterCount(string filterDialogMaxFilterCount)
			{
				f.FilterDialogMaxFilterCount = filterDialogMaxFilterCount;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDialogContainment"/>
			/// </summary>
			/// <param name="filterDialogContainment"></param>
			/// <returns></returns>
			public TOut FilterDialogContainment(string filterDialogContainment)
			{
				f.FilterDialogContainment = filterDialogContainment;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDialogHeight"/>
			/// </summary>
			/// <param name="filterDialogHeight"></param>
			/// <returns></returns>
			public TOut FilterDialogHeight(string filterDialogHeight)
			{
				f.FilterDialogHeight = filterDialogHeight;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterDialogColumnDropDownDefaultWidth"/>
			/// </summary>
			/// <param name="filterDialogColumnDropDownDefaultWidth"></param>
			/// <returns></returns>
			public TOut FilterDialogColumnDropDownDefaultWidth(string filterDialogColumnDropDownDefaultWidth)
			{
				f.FilterDialogColumnDropDownDefaultWidth = filterDialogColumnDropDownDefaultWidth;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogFilterDropDownDefaultWidth"/>
			/// </summary>
			/// <param name="filterDialogFilterDropDownDefaultWidth"></param>
			/// <returns></returns>
			public TOut FilterDialogFilterDropDownDefaultWidth(string filterDialogFilterDropDownDefaultWidth)
			{
				f.FilterDialogFilterDropDownDefaultWidth = filterDialogFilterDropDownDefaultWidth;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogExprInputDefaultWidth"/>
			/// </summary>
			/// <param name="filterDialogExprInputDefaultWidth"></param>
			/// <returns></returns>
			public TOut FilterDialogExprInputDefaultWidth(string filterDialogExprInputDefaultWidth)
			{
				f.FilterDialogExprInputDefaultWidth = filterDialogExprInputDefaultWidth;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.RenderFilterButton"/>
			/// </summary>
			/// <param name="renderFilterButton"></param>
			/// <returns></returns>
			public TOut RenderFilterButton(bool renderFilterButton)
			{
				f.RenderFilterButton = renderFilterButton;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.FilterButtonLocation"/>
			/// </summary>
			/// <param name="location"></param>
			/// <returns></returns>
			public TOut FilterButtonLocation(Location location)
			{
				f.FilterButtonLocation = location;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.TooltipTemplate"/>
			/// </summary>
			/// <param name="tooltipTemplate"></param>
			/// <returns></returns>
			public TOut TooltipTemplate(string tooltipTemplate)
			{
				f.TooltipTemplate = tooltipTemplate;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.ShowEmptyConditions"/>
			/// </summary>
			/// <param name="showEmptyConditions"></param>
			/// <returns></returns>
			public TOut ShowEmptyConditions(bool showEmptyConditions)
			{
				f.ShowEmptyConditions = showEmptyConditions;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.ShowNullConditions"/>
			/// </summary>
			/// <param name="showNullConditions"></param>
			/// <returns></returns>
			public TOut ShowNullConditions(bool showNullConditions)
			{
				f.ShowNullConditions = showNullConditions;
				return this as TOut;
			}

			/// <summary>
			/// feature chooser text when mode is simple
			/// </summary>
			/// <param name="featureChooserText"></param>
			/// <returns></returns>
			public TOut FeatureChooserText(string featureChooserText)
			{
				f.FeatureChooserText = featureChooserText;
				return this as TOut;
			}

			/// <summary>
			/// <see cref="GridFiltering.AdvancedModeEditorsVisible"/>
			/// </summary>
			/// <param name="advancedModeEditorsVisible"></param>
			/// <returns></returns>
			public TOut AdvancedModeEditorsVisible(bool advancedModeEditorsVisible)
			{
				f.AdvancedModeEditorsVisible = advancedModeEditorsVisible;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.AdvancedModeHeaderButtonLocation"/>
			/// </summary>
			/// <param name="advancedModeHeaderButtonLocation"></param>
			/// <returns></returns>
			public TOut AdvancedModeHeaderButtonLocation(string advancedModeHeaderButtonLocation)
			{
				f.AdvancedModeHeaderButtonLocation = advancedModeHeaderButtonLocation;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogAddButtonWidth"/>
			/// </summary>
			/// <param name="filterDialogAddButtonWidth"></param>
			/// <returns></returns>
			public TOut FilterDialogAddButtonWidth(string filterDialogAddButtonWidth)
			{
				f.FilterDialogAddButtonWidth = filterDialogAddButtonWidth;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogAddConditionDropDownTemplate"/>
			/// </summary>
			/// <param name="filterDialogAddConditionDropDownTemplate"></param>
			/// <returns></returns>
			public TOut FilterDialogAddConditionDropDownTemplate(string filterDialogAddConditionDropDownTemplate)
			{
				f.FilterDialogAddConditionDropDownTemplate = filterDialogAddConditionDropDownTemplate;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogAddConditionTemplate"/>
			/// </summary>
			/// <param name="filterDialogAddConditionTemplate"></param>
			/// <returns></returns>
			public TOut FilterDialogAddConditionTemplate(string filterDialogAddConditionTemplate)
			{
				f.FilterDialogAddConditionTemplate = filterDialogAddConditionTemplate;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogFilterConditionTemplate"/>
			/// </summary>
			/// <param name="filterDialogFilterConditionTemplate"></param>
			/// <returns></returns>
			public TOut FilterDialogFilterConditionTemplate(string filterDialogFilterConditionTemplate)
			{
				f.FilterDialogFilterConditionTemplate = filterDialogFilterConditionTemplate;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogFilterTemplate"/>
			/// </summary>
			/// <param name="filterDialogFilterTemplate"></param>
			/// <returns></returns>
			public TOut FilterDialogFilterTemplate(string filterDialogFilterTemplate)
			{
				f.FilterDialogFilterTemplate = filterDialogFilterTemplate;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterDialogOkCancelButtonWidth"/>
			/// </summary>
			/// <param name="filterDialogOkCancelButtonWidth"></param>
			/// <returns></returns>
			public TOut FilterDialogOkCancelButtonWidth(string filterDialogOkCancelButtonWidth)
			{
				f.FilterDialogOkCancelButtonWidth = filterDialogOkCancelButtonWidth;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterSummaryAlwaysVisible"/>
			/// </summary>
			/// <param name="filterSummaryAlwaysVisible"></param>
			/// <returns></returns>
			public TOut FilterSummaryAlwaysVisible(bool filterSummaryAlwaysVisible)
			{
				f.FilterSummaryAlwaysVisible = filterSummaryAlwaysVisible;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.FilterSummaryTemplate"/>
			/// </summary>
			/// <param name="filterSummaryTemplate"></param>
			/// <returns></returns>
			public TOut FilterSummaryTemplate(string filterSummaryTemplate)
			{
				f.FilterSummaryTemplate = filterSummaryTemplate;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.RenderFC"/>
			/// </summary>
			/// <param name="renderFC"></param>
			/// <returns></returns>
			public TOut RenderFC(bool renderFC)
			{
				f.RenderFC = renderFC;
				return this as TOut;
			}
			/// <summary>
			/// Enables / disables filtering persistence between states
			/// </summary>
			/// <param name="persist"></param>
			/// <returns></returns>
			public TOut Persist(bool persist)
			{
				f.Persist = persist;
				return this as TOut;
			}
			/// <summary>
			/// url key for the filtering logic (AND or OR) - matching ALL ,or ANY of the expressions, respectively
			/// </summary>
			/// <param name="filterLogicUrlKey"></param>
			/// <returns></returns>
			public TOut FilterLogicUrlKey(string filterLogicUrlKey)
			{
				f.FilterLogicUrlKey = filterLogicUrlKey;
				return this as TOut;
			}

			/// <summary>
			/// feature chooser text hide when mode is simple
			/// </summary>
			/// <param name="featureChooserTextHide"></param>
			/// <returns></returns>
			public TOut FeatureChooserTextHide(string featureChooserTextHide)
			{
				f.FeatureChooserTextHide = featureChooserTextHide;
				return this as TOut;
			}

			/// <summary>
			/// feature chooser text when mode is advanced
			/// </summary>
			/// <param name="featureChooserTextAdvancedFilter"></param>
			/// <returns></returns>
			public TOut FeatureChooserTextAdvancedFilter(string featureChooserTextAdvancedFilter)
			{
				f.FeatureChooserTextAdvancedFilter = featureChooserTextAdvancedFilter;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="GridFiltering.DialogWidget"/>
			/// </summary>
			/// <param name="dialogWidget"></param>
			/// <returns></returns>
			public TOut DialogWidget(string dialogWidget)
			{
				f.DialogWidget = dialogWidget;
				return this as TOut;
			}
			/// <summary>
			/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
			/// </summary>
			/// <param name="clientEvents"></param>
			/// <returns></returns>
			public TOut ClientEvents(Dictionary<string, string> clientEvents)
			{
				f.ClientEvents = clientEvents;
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
				f.AddClientEvent(eventName, eventHandler);
				return this as TOut;
			}
			#endregion //Chained methods


		}
}