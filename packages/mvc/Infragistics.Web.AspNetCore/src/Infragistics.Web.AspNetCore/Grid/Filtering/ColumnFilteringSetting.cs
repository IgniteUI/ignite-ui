#region usings
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnFilteringSetting
    /// <summary>
    /// class describing a column filtering settingo bject
    /// </summary>
    public class ColumnFilteringSetting : ColumnEditingSettingBase
    {
        #region Constructor
        /// <summary>
        /// Constructor
        /// </summary>
        public ColumnFilteringSetting() : base()
        {
            this.AllowFiltering = true;
        }
        #endregion // Constructor

        #region Properties
        /// <summary>
        /// enables or disables filtering on a specific column. Default is true. If false, UI for filtering for the 
        /// respective column will not be rendered
        /// </summary>
        public bool? AllowFiltering
        {
            get { return GetBool("allowFiltering"); }
            set { SetBool("allowFiltering", value); }
        }

        /// <summary>
        /// Predefined (initial) filtering condition for the column. Default is auto. Filtering conditions are:
        /// contains
        /// startsWith
        /// endsWith
        /// doesNotContain
        /// equals
        /// doesNotEqual
        /// greaterThan
        /// lessThan
        /// greaterThanOrEqualTo
        /// lessThanOrEqualTo
        /// null
        /// notNull
        /// empty
        /// notEmpty
        /// today, yesterday, on, notOn, thisMonth, lastMonth, nextMonth, thisYear, lastYear, nextYear
        /// at, notAt, before, after, atOrBefore, atOrAfter
        /// </summary>
        public string FilterCondition
        {
            get { return GetString("condition"); }
            set { SetString("condition", value); }
        }

        /// <summary>
        /// Configure initial filtering expressions
        /// </summary>
        [HtmlAttributeNotBound]
        public List<DefaultFilterExpression> DefaultExpressions
        {
            get { return GetIEnumerable<List<DefaultFilterExpression>>("defaultExpressions"); }
            set { SetIEnumerable("defaultExpressions", value); }
        }

        /// <summary>
        /// A list of responsive settings determining hidden and template values per mode
        /// </summary>
        [HtmlAttributeNotBound]
        public FilteringCustomConditions CustomConditions
        {
            get { return GetModel<FilteringCustomConditions>("customConditions"); }
            set { SetModel<FilteringCustomConditions>("customConditions", value); }
        }

        /// <summary>
        /// A list of strings that determine which conditions to display for this column.
        /// </summary>
        public List<string> ConditionList
        {
            get { return GetIEnumerable<List<string>>("conditionList"); }
            set { SetIEnumerable("conditionList", value); }
        }
        #endregion // Properties
    }
    #endregion // ColumnFilteringSetting
}