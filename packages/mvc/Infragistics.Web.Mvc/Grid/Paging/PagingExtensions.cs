#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Web;
#endregion //usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    #region PagingExtensions
    /// <summary>
    /// LINQ extensions for Skip, Take and Count
    /// </summary>
    public static class PagingExtensions
    {
        #region Extensions
        /// <summary>
        /// Skip clause
        /// </summary>
        /// <param name="q"></param>
        /// <param name="count"></param>
        /// <returns></returns>
        public static IQueryable Skip(this IQueryable q, int count)
        {
            return q.Provider.CreateQuery(Expression.Call(typeof(Queryable), "Skip", new Type[] { q.ElementType }, new Expression[] { q.Expression, Expression.Constant(count) }));
        }

        /// <summary>
        /// Take clause
        /// </summary>
        /// <param name="q"></param>
        /// <param name="count"></param>
        /// <returns></returns>
        public static IQueryable Take(this IQueryable q, int count)
        {
            return q.Provider.CreateQuery(Expression.Call(typeof(Queryable), "Take", new Type[] { q.ElementType }, new Expression[] { q.Expression, Expression.Constant(count) }));
        }

        /// <summary>
        /// Count clause
        /// </summary>
        /// <param name="q"></param>
        /// <returns></returns>
        public static int Count(this IQueryable q)
        {
            return (int)q.Provider.Execute(Expression.Call(typeof(Queryable), "Count", new Type[] { q.ElementType }, new Expression[] { q.Expression }));
        }
        #endregion
    }
    #endregion // PagingExtensions
}