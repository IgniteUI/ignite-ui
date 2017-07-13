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
    public class ColumnFilteringLabelsBuilder<T>
    {
        #region Labels
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public ColumnFilteringLabels Labels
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
        public ColumnFilteringLabelsBuilder<T> AdvancedButtonLabel(string advancedButtonLabel)
        {
            this.settings.AdvancedButtonLabel = advancedButtonLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.After
        /// </summary>
        /// <param name="after"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> After(string after)
        {
            this.settings.After = after;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Before
        /// </summary>
        /// <param name="before"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> Before(string before)
        {
            this.settings.Before = before;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Clear
        /// </summary>
        /// <param name="clear"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> Clear(string clear)
        {
            this.settings.Clear = clear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Contains
        /// </summary>
        /// <param name="contains"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> Contains(string contains)
        {
            this.settings.Contains = contains;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.DoesNotContain
        /// </summary>
        /// <param name="doesNotContain"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> DoesNotContain(string doesNotContain)
        {
            this.settings.DoesNotContain = doesNotContain;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.DoesNotEqual
        /// </summary>
        /// <param name="doesNotEqual"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> DoesNotEqual(string doesNotEqual)
        {
            this.settings.DoesNotEqual = doesNotEqual;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Empty
        /// </summary>
        /// <param name="empty"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> Empty(string empty)
        {
            this.settings.Empty = empty;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.EndsWith
        /// </summary>
        /// <param name="endsWith"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> EndsWith(string endsWith)
        {
            this.settings.EndsWith = endsWith;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Equals
        /// </summary>
        /// <param name="equals"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> Equals(string equals)
        {
            this.settings.Equals = equals;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.False
        /// </summary>
        /// <param name="falseLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> False(string falseLabel)
        {
            this.settings.False = falseLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FalseLabel
        /// </summary>
        /// <param name="falseLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FalseLabel(string falseLabel)
        {
            this.settings.FalseLabel = falseLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogAddLabel
        /// </summary>
        /// <param name="filterDialogAddLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogAddLabel(string filterDialogAddLabel)
        {
            this.settings.FilterDialogAddLabel = filterDialogAddLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogAllLabel
        /// </summary>
        /// <param name="filterDialogAllLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogAllLabel(string filterDialogAllLabel)
        {
            this.settings.FilterDialogAllLabel = filterDialogAllLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogAnyLabel
        /// </summary>
        /// <param name="filterDialogAnyLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogAnyLabel(string filterDialogAnyLabel)
        {
            this.settings.FilterDialogAnyLabel = filterDialogAnyLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogCancelLabel
        /// </summary>
        /// <param name="filterDialogCancelLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogCancelLabel(string filterDialogCancelLabel)
        {
            this.settings.FilterDialogCancelLabel = filterDialogCancelLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogCaptionLabel
        /// </summary>
        /// <param name="filterDialogCaptionLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogCaptionLabel(string filterDialogCaptionLabel)
        {
            this.settings.FilterDialogCaptionLabel = filterDialogCaptionLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogClearAllLabel
        /// </summary>
        /// <param name="filterDialogClearAllLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogClearAllLabel(string filterDialogClearAllLabel)
        {
            this.settings.FilterDialogClearAllLabel = filterDialogClearAllLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogConditionLabel1 
        /// </summary>
        /// <param name="filterDialogConditionLabel1"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogConditionLabel1(string filterDialogConditionLabel1)
        {
            this.settings.FilterDialogConditionLabel1 = filterDialogConditionLabel1;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogConditionLabel2
        /// </summary>
        /// <param name="filterDialogConditionLabel2"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogConditionLabel2(string filterDialogConditionLabel2)
        {
            this.settings.FilterDialogConditionLabel2 = filterDialogConditionLabel2;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogErrorLabel
        /// </summary>
        /// <param name="filterDialogErrorLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogErrorLabel(string filterDialogErrorLabel)
        {
            this.settings.FilterDialogErrorLabel = filterDialogErrorLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterDialogOkLabel
        /// </summary>
        /// <param name="filterDialogOkLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterDialogOkLabel(string filterDialogOkLabel)
        {
            this.settings.FilterDialogOkLabel = filterDialogOkLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.FilterSummaryTitleLabel
        /// </summary>
        /// <param name="filterSummaryTitleLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> FilterSummaryTitleLabel(string filterSummaryTitleLabel)
        {
            this.settings.FilterSummaryTitleLabel = filterSummaryTitleLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.GreaterThan
        /// </summary>
        /// <param name="greaterThan"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> GreaterThan(string greaterThan)
        {
            this.settings.GreaterThan = greaterThan;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.GreaterThanOrEqualTo
        /// </summary>
        /// <param name="greaterThanOrEqualTo"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> GreaterThanOrEqualTo(string greaterThanOrEqualTo)
        {
            this.settings.GreaterThanOrEqualTo = greaterThanOrEqualTo;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LastMonth
        /// </summary>
        /// <param name="lastMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> LastMonth(string lastMonth)
        {
            this.settings.LastMonth = lastMonth;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LastYear
        /// </summary>
        /// <param name="lastYear"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> LastYear(string lastYear)
        {
            this.settings.LastYear = lastYear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LessThan
        /// </summary>
        /// <param name="lessThan"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> LessThan(string lessThan)
        {
            this.settings.LessThan = lessThan;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.LessThanOrEqualTo
        /// </summary>
        /// <param name="lessThanOrEqualTo"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> LessThanOrEqualTo(string lessThanOrEqualTo)
        {
            this.settings.LessThanOrEqualTo = lessThanOrEqualTo;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NextMonth
        /// </summary>
        /// <param name="nextMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> NextMonth(string nextMonth)
        {
            this.settings.NextMonth = nextMonth;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.nextYear
        /// </summary>
        /// <param name="nextYear"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> NextYear(string nextYear)
        {
            this.settings.NextYear = nextYear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NoFilter
        /// </summary>
        /// <param name="noFilter"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> NoFilter(string noFilter)
        {
            this.settings.NoFilter = noFilter;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NotEmpty
        /// </summary>
        /// <param name="notEmpty"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> NotEmpty(string notEmpty)
        {
            this.settings.NotEmpty = notEmpty;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NotNull
        /// </summary>
        /// <param name="notNull"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> NotNull(string notNull)
        {
            this.settings.NotNull = notNull;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NotOn
        /// </summary>
        /// <param name="notOn"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> NotOn(string notOn)
        {
            this.settings.NotOn = notOn;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.NullLabel
        /// </summary>
        /// <param name="nullLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> NullLabel(string nullLabel)
        {
            this.settings.NullLabel = nullLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.On
        /// </summary>
        /// <param name="on"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> On(string on)
        {
            this.settings.On = on;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.ThisMonth
        /// </summary>
        /// <param name="thisMonth"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> ThisMonth(string thisMonth)
        {
            this.settings.ThisMonth = thisMonth;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.ThisYear
        /// </summary>
        /// <param name="thisYear"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> ThisYear(string thisYear)
        {
            this.settings.ThisYear = thisYear;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.today
        /// </summary>
        /// <param name="today"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> Today(string today)
        {
            this.settings.Today = today;
            return this;
        }
		/// <summary>
		/// see ColumnFilteringLabels.True
		/// </summary>
		/// <param name="trueLabel"></param>
		/// <returns></returns>
		public ColumnFilteringLabelsBuilder<T> True(string trueLabel)
        {
            this.settings.True = trueLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.TrueLabel
        /// </summary>
        /// <param name="trueLabel"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> TrueLabel(string trueLabel)
        {
            this.settings.TrueLabel = trueLabel;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringLabels.Yesterday
        /// </summary>
        /// <param name="yesterday"></param>
        /// <returns></returns>
        public ColumnFilteringLabelsBuilder<T> Yesterday(string yesterday)
        {
            this.settings.Yesterday = yesterday;
            return this;
        }



        #region Members
        private ColumnFilteringLabels settings = new ColumnFilteringLabels();
        #endregion

    }
}