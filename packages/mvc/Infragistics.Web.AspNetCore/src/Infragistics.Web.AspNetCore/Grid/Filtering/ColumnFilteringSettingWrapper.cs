#region usings
using System;
using System.Collections.Generic;
using System.Linq;

#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnFilteringSettingWrapper
    /// <summary>
    /// class used to wrap the ColumnFilteringSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class ColumnFilteringSettingWrapper
    {
        #region Members
        private ColumnFilteringSetting f = new ColumnFilteringSetting();
        #endregion

        #region Setting
        /// <summary>
        /// returns the wrapped ColumnFilteringSetting object
        /// </summary>
        public ColumnFilteringSetting Setting
        {
            get
            {
                return f;
            }
        }
        #endregion

        #region Chained methods
        /// <summary>
        /// ColumnFilteringSetting.AllowFiltering
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper AllowFiltering(bool allow)
        {
            this.f.AllowFiltering = allow;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringSetting.FilterCondition
        /// </summary>
        /// <param name="condition"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper FilterCondition(string condition)
        {
            this.f.FilterCondition = condition;
            return this;
        }
        /// <summary>
        /// Set list of default filtering expressions which should be applied on initialization
        /// </summary>
        /// <param name="defaultExpressions"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper DefaultExpressions(List<DefaultFilterExpression> defaultExpressions)
        {
            this.f.DefaultExpressions = defaultExpressions;
            return this;
        }

        /// <summary>
        /// Set list of default filtering expressions which should be applied on initialization
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper DefaultExpressions(Action<DefaultFilterExpressionBuilder<DefaultFilterExpression>> builder)
        {
            var b = new DefaultFilterExpressionBuilder<DefaultFilterExpression>();
            builder(b);
            this.f.DefaultExpressions = b.Expressions;
            return this;
        }

        /// <summary>
        /// A list of strings that determine which conditions to display for this column.
        /// </summary>
        /// <param name="conditions"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper ConditionList(List<string> conditions)
        {
            this.f.ConditionList = conditions;
            return this;
        }

        /// <summary>
        /// Set list of custom filtering conditions for this column
        /// </summary>
        /// <param name="cond"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper CustomConditions(Action<FilteringCustomConditionsWrapper> cond)
        {
            var c = new FilteringCustomConditionsWrapper();
            cond(c);
            this.f.CustomConditions = c.CustomConditions;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringSetting.ColumnIndex
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper ColumnIndex(int index)
        {
            this.f.ColumnIndex = index;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringSetting.ColumnKey
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper ColumnKey(string key)
        {
            this.f.ColumnKey = key;
            return this;
        }
        #endregion

    }
    #endregion
}