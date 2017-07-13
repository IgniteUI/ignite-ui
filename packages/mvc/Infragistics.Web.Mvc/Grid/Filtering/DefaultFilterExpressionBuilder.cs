#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region DefaultFilterExpressionBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the DefaultFilterExpression collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class DefaultFilterExpressionBuilder<T> : ICollection<DefaultFilterExpression> where T : class
    {
        #region Members
        private List<DefaultFilterExpression> expressions = new List<DefaultFilterExpression>();
        #endregion // Members

        #region Expressions
        /// <summary>
        /// list of DefaultFilterExpression objects 
        /// </summary>
        public List<DefaultFilterExpression> Expressions
        {
            get
            {
                return this.expressions;
            }
        }
        #endregion //Expressions

        #region DefaultExpression
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public DefaultFilterExpressionWrapper DefaultExpression()
        {
            var defaultFilterExpressionWrapper = new DefaultFilterExpressionWrapper();
            expressions.Add(defaultFilterExpressionWrapper.DefaultExpression);
            return defaultFilterExpressionWrapper;
        }
        #endregion //DefaultExpression

        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<DefaultFilterExpression> GetEnumerator()
        {
            return expressions.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return expressions.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<DefaultFilterExpression>.Add(DefaultFilterExpression s)
        {
            expressions.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<DefaultFilterExpression>.Clear()
        {
            expressions.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<DefaultFilterExpression>.Remove(DefaultFilterExpression s)
        {
            return expressions.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<DefaultFilterExpression>.IsReadOnly
        {
            get
            {
                return false;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<DefaultFilterExpression>.Count
        {
            get
            {
                return expressions.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<DefaultFilterExpression>.Contains(DefaultFilterExpression s)
        {
            return expressions.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<DefaultFilterExpression>.CopyTo(DefaultFilterExpression[] array, int arrayIndex)
        {
            expressions.CopyTo(array, arrayIndex);
        }
        #endregion // Overrides
    }
    #endregion
}