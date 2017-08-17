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
        /// see ColumnFilteringLabels.advancedButtonLabel
        /// </summary>
        /// <param name="advancedButtonLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> AdvancedButtonLabel(string advancedButtonLabel)
        {
            this.settings.AdvancedButtonLabel = advancedButtonLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.After
        /// </summary>
        /// <param name="after"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> AfterLabel(string after)
        {
            this.settings.AfterLabel = after;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Before
        /// </summary>
        /// <param name="before"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Before(string before)
        {
            this.settings.BeforeLabel = before;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Clear
        /// </summary>
        /// <param name="clear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Clear(string clear)
        {
            this.settings.ClearLabel = clear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Contains
        /// </summary>
        /// <param name="contains"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Contains(string contains)
        {
            this.settings.ContainsLabel = contains;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.DoesNotContain
        /// </summary>
        /// <param name="doesNotContain"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> DoesNotContain(string doesNotContain)
        {
            this.settings.DoesNotContainsLabel = doesNotContain;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.DoesNotEqual
        /// </summary>
        /// <param name="doesNotEqual"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> DoesNotEqual(string doesNotEqual)
        {
            this.settings.DoesNotEqualLabel = doesNotEqual;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Empty
        /// </summary>
        /// <param name="empty"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Empty(string empty)
        {
            this.settings.EmptyLabel = empty;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.EndsWith
        /// </summary>
        /// <param name="endsWith"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> EndsWith(string endsWith)
        {
            this.settings.EndsWithLabel = endsWith;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Equals
        /// </summary>
        /// <param name="equals"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Equals(string equals)
        {
            this.settings.EqualsLabel = equals;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.False
        /// </summary>
        /// <param name="falseLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> False(string falseLabel)
        {
            this.settings.EqualsLabel = falseLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FalseLabel
        /// </summary>
        /// <param name="falseLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FalseLabel(string falseLabel)
        {
            this.settings.FalseLabel = falseLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogAddLabel
        /// </summary>
        /// <param name="filterDialogAddLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogAddLabel(string filterDialogAddLabel)
        {
            this.settings.FilterDialogAddLabel = filterDialogAddLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogAllLabel
        /// </summary>
        /// <param name="filterDialogAllLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogAllLabel(string filterDialogAllLabel)
        {
            this.settings.FilterDialogAllLabel = filterDialogAllLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogAnyLabel
        /// </summary>
        /// <param name="filterDialogAnyLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogAnyLabel(string filterDialogAnyLabel)
        {
            this.settings.FilterDialogAnyLabel = filterDialogAnyLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogCancelLabel
        /// </summary>
        /// <param name="filterDialogCancelLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogCancelLabel(string filterDialogCancelLabel)
        {
            this.settings. = filterDialogCancelLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogCaptionLabel
        /// </summary>
        /// <param name="filterDialogCaptionLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogCaptionLabel(string filterDialogCaptionLabel)
        {
            this.settings. = filterDialogCaptionLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogClearAllLabel
        /// </summary>
        /// <param name="filterDialogClearAllLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogClearAllLabel(string filterDialogClearAllLabel)
        {
            this.settings. = filterDialogClearAllLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogConditionLabel1 
        /// </summary>
        /// <param name="filterDialogConditionLabel1"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogConditionLabel1(string filterDialogConditionLabel1)
        {
            this.settings. = filterDialogConditionLabel1;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogConditionLabel2
        /// </summary>
        /// <param name="filterDialogConditionLabel2"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogConditionLabel2(string filterDialogConditionLabel2)
        {
            this.settings.FilterDialogConditionLabel2 = filterDialogConditionLabel2;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogErrorLabel
        /// </summary>
        /// <param name="filterDialogErrorLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogErrorLabel(string filterDialogErrorLabel)
        {
            this.settings. = filterDialogErrorLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogOkLabel
        /// </summary>
        /// <param name="filterDialogOkLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterDialogOkLabel(string filterDialogOkLabel)
        {
            this.settings. = filterDialogOkLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterSummaryTitleLabel
        /// </summary>
        /// <param name="filterSummaryTitleLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> FilterSummaryTitleLabel(string filterSummaryTitleLabel)
        {
            this.settings.FilterSummaryTitleLabel = filterSummaryTitleLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.GreaterThan
        /// </summary>
        /// <param name="greaterThan"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> GreaterThan(string greaterThan)
        {
            this.settings. = greaterThan;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.GreaterThanOrEqualTo
        /// </summary>
        /// <param name="greaterThanOrEqualTo"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> GreaterThanOrEqualTo(string greaterThanOrEqualTo)
        {
            this.settings. = greaterThanOrEqualTo;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LastMonth
        /// </summary>
        /// <param name="lastMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LastMonth(string lastMonth)
        {
            this.settings. = lastMonth;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LastYear
        /// </summary>
        /// <param name="lastYear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LastYear(string lastYear)
        {
            this.settings. = lastYear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LessThan
        /// </summary>
        /// <param name="lessThan"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LessThan(string lessThan)
        {
            this.settings. = lessThan;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LessThanOrEqualTo
        /// </summary>
        /// <param name="lessThanOrEqualTo"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> LessThanOrEqualTo(string lessThanOrEqualTo)
        {
            this.settings. = lessThanOrEqualTo;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NextMonth
        /// </summary>
        /// <param name="nextMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NextMonth(string nextMonth)
        {
            this.settings. = nextMonth;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.nextYear
        /// </summary>
        /// <param name="nextYear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NextYear(string nextYear)
        {
            this.settings. = nextYear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NoFilter
        /// </summary>
        /// <param name="noFilter"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NoFilter(string noFilter)
        {
            this.settings. = noFilter;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NotEmpty
        /// </summary>
        /// <param name="notEmpty"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NotEmpty(string notEmpty)
        {
            this.settings. = notEmpty;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NotNull
        /// </summary>
        /// <param name="notNull"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NotNull(string notNull)
        {
            this.settings. = notNull;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NotOn
        /// </summary>
        /// <param name="notOn"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NotOn(string notOn)
        {
            this.settings. = notOn;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NullLabel
        /// </summary>
        /// <param name="nullLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> NullLabel(string nullLabel)
        {
            this.settings. = nullLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.On
        /// </summary>
        /// <param name="on"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> On(string on)
        {
            this.settings. = on;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.ThisMonth
        /// </summary>
        /// <param name="thisMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> ThisMonth(string thisMonth)
        {
            this.settings. = thisMonth;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.ThisYear
        /// </summary>
        /// <param name="thisYear"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> ThisYear(string thisYear)
        {
            this.settings. = thisYear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.today
        /// </summary>
        /// <param name="today"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Today(string today)
        {
            this.settings. = today;
            return this;
        }
		/// <summary>
		/// see ColumnFilteringLabels.True
		/// </summary>
		/// <param name="trueLabel"></param>
		/// <returns></returns>
		public ColumnFilteringLocaleBuilder<T> True(string trueLabel)
        {
            this.settings. = trueLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.TrueLabel
        /// </summary>
        /// <param name="trueLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> TrueLabel(string trueLabel)
        {
            this.settings. = trueLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Yesterday
        /// </summary>
        /// <param name="yesterday"></param>
        /// <returns></returns>
        public ColumnFilteringLocaleBuilder<T> Yesterday(string yesterday)
        {
            this.settings.Yesterday = yesterday;
            return this;
        }



        #region Members
        private FilteringLocale settings = new FilteringLocale();
        #endregion

    }
}