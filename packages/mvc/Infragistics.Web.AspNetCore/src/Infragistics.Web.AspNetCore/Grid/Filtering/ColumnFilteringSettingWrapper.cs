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
    public class ColumnFilteringSettingWrapper : ColumnEditingSettingWrapperBase<ColumnFilteringSetting, ColumnFilteringSettingWrapper>
    {
        #region Chained methods
        /// <summary>
        /// ColumnFilteringSetting.AllowFiltering
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper AllowFiltering(bool allow)
        {
            this.s.AllowFiltering = allow;
            return this;
        }

        /// <summary>
        /// see ColumnFilteringSetting.FilterCondition
        /// </summary>
        /// <param name="condition"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper FilterCondition(string condition)
        {
            this.s.FilterCondition = condition;
            return this;
        }

        /// <summary>
        /// Set list of default filtering expressions which should be applied on initialization
        /// </summary>
        /// <param name="defaultExpressions"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper DefaultExpressions(List<DefaultFilterExpression> defaultExpressions)
        {
            this.s.DefaultExpressions = defaultExpressions;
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
            this.s.DefaultExpressions = b.Expressions;
            return this;
        }

        /// <summary>
        /// A list of strings that determine which conditions to display for this column.
        /// </summary>
        /// <param name="conditions"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper ConditionList(List<string> conditions)
        {
            this.s.ConditionList = conditions;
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
            this.s.CustomConditions = c.CustomConditions;
            return this;
        }
        /// <summary>
        /// see ColumnFilteringSetting.ColumnIndex
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }

		/// <summary>
        /// <see cref="ColumnEditingSettingBase.TextEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper TextEditorOptions(Action<ColumnFilteringTextEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.TextEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.MaskEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper MaskEditorOptions(Action<ColumnFilteringMaskEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.MaskEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.DateEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper DateEditorOptions(Action<ColumnFilteringDateEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.DateEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.TimePickerOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper TimePickerOptions(Action<ColumnFilteringTimePickerOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.TimePickerOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.NumericEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper NumericEditorOptions(Action<ColumnFilteringNumericEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.NumericEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.CheckBoxEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper CheckBoxEditorOptions(Action<ColumnFilteringCheckBoxEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.CheckBoxEditorOptions);
        }

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.ComboEditorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper ComboEditorOptions(Action<ColumnFilteringComboEditorOptionsWrapper> wrapperAction)
        {
            return this.ExecuteWrapperAction(wrapperAction, this.s.ComboEditorOptions);
        }
        #endregion

    }
    #endregion
}