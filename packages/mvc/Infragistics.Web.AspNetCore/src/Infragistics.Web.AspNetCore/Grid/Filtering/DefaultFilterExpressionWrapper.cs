#region usings
using System;
using System.Collections.Generic;
using System.Linq;

#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region DefaultFilterExpressionWrapper
    /// <summary>
    /// class used to wrap the DefaultFilterExpression, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class DefaultFilterExpressionWrapper
    {
        #region Members
        private DefaultFilterExpression e = new DefaultFilterExpression();
        #endregion

        #region Setting
        /// <summary>
        /// returns the wrapped DefaultFilterExpression object
        /// </summary>
        public DefaultFilterExpression DefaultExpression
        {
            get
            {
                return e;
            }
        }
        #endregion

        #region Chained methods
        /// <summary>
        /// see DefaultFilterExpression.Expression
        /// </summary>
        /// <param name="expression"></param>
        /// <returns></returns>
        public DefaultFilterExpressionWrapper Expression(string expression)
        {
            this.e.Expression = expression;
            return this;
        }
        /// <summary>
        /// see DefaultFilterExpression.Condition
        /// </summary>
        /// <param name="condition"></param>
        /// <returns></returns>
        public DefaultFilterExpressionWrapper Condition(FilterCondition condition)
        {
            string strCondition = condition.ToString();
            strCondition = Char.ToLowerInvariant(strCondition[0]) + strCondition.Substring(1);
            this.e.Condition = strCondition;
            return this;
        }

        /// <summary>
        /// see DefaultFilterExpression.Condition
        /// </summary>
        /// <param name="condition"></param>
        /// <returns></returns>
        public DefaultFilterExpressionWrapper Condition(string condition)
        {
            this.e.Condition = condition;
            return this;
        }

        /// <summary>
        /// see DefaultFilterExpression.Logic
        /// </summary>
        /// <param name="logic"></param>
        /// <returns></returns>
        public DefaultFilterExpressionWrapper Logic(FilterLogic logic)
        {
            this.e.Logic = logic.ToString();
            return this;
        }
        #endregion

    }
    #endregion
}