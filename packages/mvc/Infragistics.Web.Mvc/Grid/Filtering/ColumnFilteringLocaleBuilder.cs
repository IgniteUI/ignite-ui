using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Filtering
{
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Labels collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ColumnFilteringLocaleBuilder<T>
    {
        #region Labels
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public FilteringLocale Locale
        {
            get
            {
                return this.settings;
            }
        }
        #endregion 
        /// <summary>
        /// see FilteringLocale.filterSummaryTemplate
        /// </summary>
        /// <param name="filterSummaryTemplate"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterSummaryTemplate(string filterSummaryTemplate)
        {
            this.settings.FilterSummaryTemplate = filterSummaryTemplate;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.tooltipTemplate
        /// </summary>
        /// <param name="tooltipTemplate"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> TooltipTemplate(string tooltipTemplate)
        {
            this.settings.TooltipTemplate = tooltipTemplate;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.featureChooserText
        /// </summary>
        /// <param name="featureChooserText"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FeatureChooserText(string featureChooserText)
        {
            this.settings.FeatureChooserText = featureChooserText;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.featureChooserTextHide
        /// </summary>
        /// <param name="featureChooserTextHide"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FeatureChooserTextHide(string featureChooserTextHide)
        {
            this.settings.FeatureChooserTextHide = featureChooserTextHide;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.featureChooserTextAdvancedFilter
        /// </summary>
        /// <param name="featureChooserTextAdvancedFilter"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FeatureChooserTextAdvancedFilter(string featureChooserTextAdvancedFilter)
        {
            this.settings.FeatureChooserTextAdvancedFilter = featureChooserTextAdvancedFilter;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.advancedButtonLabel
        /// </summary>
        /// <param name="advancedButtonLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> AdvancedButtonLabel(string advancedButtonLabel)
        {
            this.settings.AdvancedButtonLabel = advancedButtonLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.After
        /// </summary>
        /// <param name="after"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> AfterLabel(string after)
        {
            this.settings.AfterLabel = after;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.Before
        /// </summary>
        /// <param name="before"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Before(string before)
        {
            this.settings.BeforeLabel = before;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.Clear
        /// </summary>
        /// <param name="clear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Clear(string clear)
        {
            this.settings.ClearLabel = clear;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.Contains
        /// </summary>
        /// <param name="contains"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Contains(string contains)
        {
            this.settings.ContainsLabel = contains;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.DoesNotContain
        /// </summary>
        /// <param name="doesNotContain"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> DoesNotContain(string doesNotContain)
        {
            this.settings.DoesNotContainsLabel = doesNotContain;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.DoesNotEqual
        /// </summary>
        /// <param name="doesNotEqual"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> DoesNotEqual(string doesNotEqual)
        {
            this.settings.DoesNotEqualLabel = doesNotEqual;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.Empty
        /// </summary>
        /// <param name="empty"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Empty(string empty)
        {
            this.settings.EmptyLabel = empty;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.EndsWith
        /// </summary>
        /// <param name="endsWith"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> EndsWith(string endsWith)
        {
            this.settings.EndsWithLabel = endsWith;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.Equals
        /// </summary>
        /// <param name="equals"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Equals(string equals)
        {
            this.settings.EqualsLabel = equals;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.False
        /// </summary>
        /// <param name="falseLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> False(string falseLabel)
        {
            this.settings.FalseLabel = falseLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FalseLabel
        /// </summary>
        /// <param name="falseLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FalseLabel(string falseLabel)
        {
            this.settings.FalseLabel = falseLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogAddLabel
        /// </summary>
        /// <param name="filterDialogAddLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogAddLabel(string filterDialogAddLabel)
        {
            this.settings.FilterDialogAddLabel = filterDialogAddLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogAllLabel
        /// </summary>
        /// <param name="filterDialogAllLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogAllLabel(string filterDialogAllLabel)
        {
            this.settings.FilterDialogAllLabel = filterDialogAllLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogAnyLabel
        /// </summary>
        /// <param name="filterDialogAnyLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogAnyLabel(string filterDialogAnyLabel)
        {
            this.settings.FilterDialogAnyLabel = filterDialogAnyLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogCancelLabel
        /// </summary>
        /// <param name="filterDialogCancelLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogCancelLabel(string filterDialogCancelLabel)
        {
            this.settings.FilterDialogCancelLabel = filterDialogCancelLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogCaptionLabel
        /// </summary>
        /// <param name="filterDialogCaptionLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogCaptionLabel(string filterDialogCaptionLabel)
        {
            this.settings.FilterDialogCaptionLabel = filterDialogCaptionLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogClearAllLabel
        /// </summary>
        /// <param name="filterDialogClearAllLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogClearAllLabel(string filterDialogClearAllLabel)
        {
            this.settings.FilterDialogClearAllLabel = filterDialogClearAllLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogConditionLabel1 
        /// </summary>
        /// <param name="filterDialogConditionLabel1"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogConditionLabel1(string filterDialogConditionLabel1)
        {
            this.settings.FilterDialogConditionLabel1 = filterDialogConditionLabel1;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogConditionLabel2
        /// </summary>
        /// <param name="filterDialogConditionLabel2"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogConditionLabel2(string filterDialogConditionLabel2)
        {
            this.settings.FilterDialogConditionLabel2 = filterDialogConditionLabel2;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogErrorLabel
        /// </summary>
        /// <param name="filterDialogErrorLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogErrorLabel(string filterDialogErrorLabel)
        {
            this.settings.FilterDialogErrorLabel = filterDialogErrorLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterDialogOkLabel
        /// </summary>
        /// <param name="filterDialogOkLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogOkLabel(string filterDialogOkLabel)
        {
            this.settings.FilterDialogOkLabel = filterDialogOkLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.FilterSummaryTitleLabel
        /// </summary>
        /// <param name="filterSummaryTitleLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterSummaryTitleLabel(string filterSummaryTitleLabel)
        {
            this.settings.FilterSummaryTitleLabel = filterSummaryTitleLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.GreaterThan
        /// </summary>
        /// <param name="greaterThan"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> GreaterThan(string greaterThan)
        {
            this.settings.GreaterThanLabel = greaterThan;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.GreaterThanOrEqualTo
        /// </summary>
        /// <param name="greaterThanOrEqualTo"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> GreaterThanOrEqualTo(string greaterThanOrEqualTo)
        {
            this.settings.GreaterThanOrEqualToLabel = greaterThanOrEqualTo;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.LastMonth
        /// </summary>
        /// <param name="lastMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LastMonth(string lastMonth)
        {
            this.settings.LastMonthLabel = lastMonth;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.LastYear
        /// </summary>
        /// <param name="lastYear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LastYear(string lastYear)
        {
            this.settings.LastYearLabel = lastYear;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.LessThan
        /// </summary>
        /// <param name="lessThan"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LessThan(string lessThan)
        {
            this.settings.LessThanLabel = lessThan;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.LessThanOrEqualTo
        /// </summary>
        /// <param name="lessThanOrEqualTo"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LessThanOrEqualTo(string lessThanOrEqualTo)
        {
            this.settings.LessThanOrEqualToLabel = lessThanOrEqualTo;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.NextMonth
        /// </summary>
        /// <param name="nextMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NextMonth(string nextMonth)
        {
            this.settings.NextMonthLabel = nextMonth;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.nextYear
        /// </summary>
        /// <param name="nextYear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NextYear(string nextYear)
        {
            this.settings.NextYearLabel = nextYear;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.NoFilter
        /// </summary>
        /// <param name="noFilter"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NoFilter(string noFilter)
        {
            this.settings.NoFilterLabel = noFilter;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.NotEmpty
        /// </summary>
        /// <param name="notEmpty"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NotEmpty(string notEmpty)
        {
            this.settings.NotEmptyLabel = notEmpty;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.NotNull
        /// </summary>
        /// <param name="notNull"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NotNull(string notNull)
        {
            this.settings.NotNullLabel = notNull;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.NotOn
        /// </summary>
        /// <param name="notOn"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NotOn(string notOn)
        {
            this.settings.NotOnLabel = notOn;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.NullLabel
        /// </summary>
        /// <param name="nullLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NullLabel(string nullLabel)
        {
            this.settings.NullLabel = nullLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.On
        /// </summary>
        /// <param name="on"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> On(string on)
        {
            this.settings.OnLabel = on;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.ThisMonth
        /// </summary>
        /// <param name="thisMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> ThisMonth(string thisMonth)
        {
            this.settings.ThisMonthLabel = thisMonth;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.ThisYear
        /// </summary>
        /// <param name="thisYear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> ThisYear(string thisYear)
        {
            this.settings.ThisYearLabel = thisYear;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.today
        /// </summary>
        /// <param name="today"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Today(string today)
        {
            this.settings.TodayLabel = today;
            return this;
        }
		/// <summary>
		/// see FilteringLocale.True
		/// </summary>
		/// <param name="trueLabel"></param>
		/// <returns></returns>
		public ColumnFilteringLocaleBuilder<T> True(string trueLabel)
        {
            this.settings.TrueLabel = trueLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.TrueLabel
        /// </summary>
        /// <param name="trueLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> TrueLabel(string trueLabel)
        {
            this.settings.TrueLabel = trueLabel;
            return this;
        }
        /// <summary>
        /// see FilteringLocale.Yesterday
        /// </summary>
        /// <param name="yesterday"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Yesterday(string yesterday)
        {
            this.settings.YesterdayLabel = yesterday;
            return this;
        }



        #region Members
        private FilteringLocale settings = new FilteringLocale();
        #endregion

    }
}