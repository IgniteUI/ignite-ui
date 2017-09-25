using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Filtering
{
    public class FilteringLocale : ModelBase
    {
        /// <summary>
        /// Filter summary template
        /// </summary>
        public string FilterSummaryTemplate
        {
            get { return GetString("filterSummaryTemplate"); }
            set { SetString("filterSummaryTemplate", value); }
        }
        /// <summary>
        /// Tooltip template
        /// </summary>
        public string TooltipTemplate
        {
            get { return GetString("tooltipTemplate"); }
            set { SetString("tooltipTemplate", value); }
        }
        /// <summary>
        /// Feature chooser text
        /// </summary>
        public string FeatureChooserText
        {
            get { return GetString("featureChooserText"); }
            set { SetString("featureChooserText", value); }
        }
        /// <summary>
        /// Feature chooser text hide
        /// </summary>
        public string FeatureChooserTextHide
        {
            get { return GetString("featureChooserTextHide"); }
            set { SetString("featureChooserTextHide", value); }
        }
        /// <summary>
        /// Feature chooser text advanced filter
        /// </summary>
        public string FeatureChooserTextAdvancedFilter
        {
            get { return GetString("featureChooserTextAdvancedFilter"); }
            set { SetString("featureChooserTextAdvancedFilter", value); }
        }
        /// <summary>
        /// Advanced filtering button label text
        /// </summary>
        public string AdvancedButtonLabel
        {
            get { return GetString("advancedButtonLabel"); }
            set { SetString("advancedButtonLabel", value); }
        }
        /// <summary>
        /// "after" condition label text
        /// </summary>
        public string AfterLabel
        {
            get { return GetString("afterLabel"); }
            set { SetString("afterLabel", value); }
        }
        /// <summary>
        /// "before" condition label text
        /// </summary>
        public string BeforeLabel
        {
            get { return GetString("beforeLabel"); }
            set { SetString("beforeLabel", value); }
        }
        /// <summary>
        /// "clear" condition label text
        /// </summary>
        public string ClearLabel
        {
            get { return GetString("clearLabel"); }
            set { SetString("clearLabel", value); }
        }
        /// <summary>
        /// "contains" condition label text
        /// </summary>
        public string ContainsLabel
        {
            get { return GetString("containsLabel"); }
            set { SetString("containsLabel", value); }
        }
        /// <summary>
        /// "doesNotContain" condition label text
        /// </summary>
        public string DoesNotContainsLabel
        {
            get { return GetString("doesNotContainLabel"); }
            set { SetString("doesNotContainLabel", value); }
        }
        /// <summary>
        /// "doesNotEqual" condition label text
        /// </summary>
        public string DoesNotEqualLabel
        {
            get { return GetString("doesNotEqualLabel"); }
            set { SetString("doesNotEqualLabel", value); }
        }
        /// <summary>
        /// "empty" condition label text
        /// </summary>
        public string EmptyLabel
        {
            get { return GetString("emptyLabel"); }
            set { SetString("emptyLabel", value); }
        }
        /// <summary>
        /// "endsWith" condition label text
        /// </summary>
        public string EndsWithLabel
        {
            get { return GetString("endsWithLabel"); }
            set { SetString("endsWithLabel", value); }
        }
        /// <summary>
        /// "equals" condition label text
        /// </summary>
        public string EqualsLabel
        {
            get { return GetString("equalsLabel"); }
            set { SetString("equalsLabel", value); }
        }
        /// <summary>
        /// "false" condition label text
        /// </summary>
        public string FalseLabel
        {
            get { return GetString("falseLabel"); }
            set { SetString("falseLabel", value); }
        }

        /// <summary>
        /// "true" condition label text
        /// </summary>
        public string TrueLabel
        {
            get { return GetString("trueLabel"); }
            set { SetString("trueLabel", value); }
        }

        /// <summary>
        /// "filterDialogAdd" condition label text
        /// </summary>
        public string FilterDialogAddLabel
        {
            get { return GetString("filterDialogAddLabel"); }
            set { SetString("filterDialogAddLabel", value); }
        }
        /// <summary>
        /// "filterDialogAll"  label text
        /// </summary>
        public string FilterDialogAllLabel
        {
            get { return GetString("filterDialogAddLabel"); }
            set { SetString("filterDialogAllLabel", value); }
        }
        /// <summary>
        /// "filterDialogAny"  label text
        /// </summary>
        public string FilterDialogAnyLabel
        {
            get { return GetString("filterDialogAnyLabel"); }
            set { SetString("filterDialogAnyLabel", value); }
        }
        /// <summary>
        /// "filterDialogCancel"  label text
        /// </summary>
        public string FilterDialogCancelLabel
        {
            get { return GetString("filterDialogCancelLabel"); }
            set { SetString("filterDialogCancelLabel", value); }
        }
        /// <summary>
        /// "filterDialogCaption" label text
        /// </summary>
        public string FilterDialogCaptionLabel
        {
            get { return GetString("filterDialogCaptionLabel"); }
            set { SetString("filterDialogCaptionLabel", value); }
        }
        /// <summary>
        /// "filterDialogClearAll" condition label text
        /// </summary>
        public string FilterDialogClearAllLabel
        {
            get { return GetString("filterDialogClearAllLabel"); }
            set { SetString("filterDialogClearAllLabel", value); }
        }
        /// <summary>
        /// "filterDialogConditionLabel1" label text
        /// </summary>
        public string FilterDialogConditionLabel1
        {
            get { return GetString("filterDialogConditionLabel1"); }
            set { SetString("filterDialogConditionLabel1", value); }
        }
        /// <summary>
        /// "filterDialogCondition2" label text
        /// </summary>
        public string FilterDialogConditionLabel2
        {
            get { return GetString("filterDialogConditionLabel2"); }
            set { SetString("filterDialogConditionLabel2", value); }
        }
        /// <summary>
        /// "filterDialogError" label text
        /// </summary>
        public string FilterDialogErrorLabel
        {
            get { return GetString("filterDialogErrorLabel"); }
            set { SetString("filterDialogErrorLabel", value); }
        }
        /// <summary>
        /// "filterDialogOkLabel" label text
        /// </summary>
        public string FilterDialogOkLabel
        {
            get { return GetString("filterDialogOkLabel"); }
            set { SetString("filterDialogOkLabel", value); }
        }
        /// <summary>
        /// "filterSummaryTitle" label text
        /// </summary>
        public string FilterSummaryTitleLabel
        {
            get { return GetString("filterSummaryTitleLabel"); }
            set { SetString("filterSummaryTitleLabel", value); }
        }
        /// <summary>
        /// "greaterThan" condition label text
        /// </summary>
        public string GreaterThanLabel
        {
            get { return GetString("greaterThanLabel"); }
            set { SetString("greaterThanLabel", value); }
        }
        /// <summary>
        /// "greaterThanOrEqualTo" condition label text
        /// </summary>
        public string GreaterThanOrEqualToLabel
        {
            get { return GetString("greaterThanOrEqualToLabel"); }
            set { SetString("greaterThanOrEqualToLabel", value); }
        }
        /// <summary>
        /// "lastMonth" condition label text
        /// </summary>
        public string LastMonthLabel
        {
            get { return GetString("lastMonthLabel"); }
            set { SetString("lastMonthLabel", value); }
        }
        /// <summary>
        /// "lastYear" condition label text
        /// </summary>
        public string LastYearLabel
        {
            get { return GetString("lastYearLabel"); }
            set { SetString("lastYearLabel", value); }
        }
        /// <summary>
        /// "lessThan" condition label text
        /// </summary>
        public string LessThanLabel
        {
            get { return GetString("lessThanLabel"); }
            set { SetString("lessThanLabel", value); }
        }
        /// <summary>
        /// "lessThanOrEqualTo" condition label text
        /// </summary>
        public string LessThanOrEqualToLabel
        {
            get { return GetString("lessThanOrEqualToLabel"); }
            set { SetString("lessThanOrEqualToLabel", value); }
        }
        /// <summary>
        /// "nextMonth" condition label text
        /// </summary>
        public string NextMonthLabel
        {
            get { return GetString("nextMonthLabel"); }
            set { SetString("nextMonthLabel", value); }
        }
        /// <summary>
        /// "nextYear" condition label text
        /// </summary>
        public string NextYearLabel
        {
            get { return GetString("nextYearLabel"); }
            set { SetString("nextYearLabel", value); }
        }
        /// <summary>
        /// "noFilter" condition label text
        /// </summary>
        public string NoFilterLabel
        {
            get { return GetString("noFilterLabel"); }
            set { SetString("noFilterLabel", value); }
        }
        /// <summary>
        /// "notEmpty" condition label text
        /// </summary>
        public string NotEmptyLabel
        {
            get { return GetString("notEmptyLabel"); }
            set { SetString("notEmptyLabel", value); }
        }
        /// <summary>
        /// "notNull" condition label text
        /// </summary>
        public string NotNullLabel
        {
            get { return GetString("notNullLabel"); }
            set { SetString("notNullLabel", value); }
        }
        /// <summary>
        /// "notOn" condition label text
        /// </summary>
        public string NotOnLabel
        {
            get { return GetString("notOnLabel"); }
            set { SetString("notOnLabel", value); }
        }
        /// <summary>
        /// "nullLabel" label text
        /// </summary>
        public string NullLabel
        {
            get { return GetString("nullLabel"); }
            set { SetString("nullLabel", value); }
        }
        /// <summary>
        /// "on" condition label text
        /// </summary>
        public string OnLabel
        {
            get { return GetString("onLabel"); }
            set { SetString("onLabel", value); }
        }
        /// <summary>
        /// "startsWith" condition label text
        /// </summary>
        public string StartsWithLabel
        {
            get { return GetString("startsWithLabel"); }
            set { SetString("startsWithLabel", value); }
        }
        /// <summary>
        /// "thisMonth" condition label text
        /// </summary>
        public string ThisMonthLabel
        {
            get { return GetString("thisMonthLabel"); }
            set { SetString("thisMonthLabel", value); }
        }
        /// <summary>
        /// "thisYear" condition label text
        /// </summary>
        public string ThisYearLabel
        {
            get { return GetString("thisYearLabel"); }
            set { SetString("thisYearLabel", value); }
        }
        /// <summary>
        /// "today" condition label text
        /// </summary>
        public string TodayLabel
        {
            get { return GetString("todayLabel"); }
            set { SetString("todayLabel", value); }
        }        /// <summary>
        /// "yesterday" condition label text
        /// </summary>
        public string YesterdayLabel
        {
            get { return GetString("yesterdayLabel"); }
            set { SetString("yesterdayLabel", value); }
        }

    }
}