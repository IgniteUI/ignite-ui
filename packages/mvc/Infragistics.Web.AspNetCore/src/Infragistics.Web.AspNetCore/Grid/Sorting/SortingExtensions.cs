#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Collections.Specialized;
using System.Linq;
using System.Linq.Expressions;
using System.Reflection;
using Microsoft.AspNetCore.Http;

#endregion // usings

#if !MOBILE
namespace Infragistics.Web.Mvc
#else
namespace Infragistics.Web.Mvc.Mobile
#endif
{
    #region SortingExtensions
    /// <summary>
    /// LINQ sorting extensions - OrderBy
    /// </summary>
    public static class SortingExtensions
    {
        #region util

	    /// <summary>
	    /// 
	    /// </summary>
	    /// <param name="expressions"></param>
	    /// <param name="queryString"></param>
	    /// <param name="sortKey"></param>
	    /// <param name="gridDataColumns"></param>
	    public static void BuildExpressions(List<SortExpression> expressions, IQueryCollection queryString, string sortKey, IEnumerable<GridColumn> gridDataColumns = null)
        {
	        var dataColumns = gridDataColumns?.ToArray();
            foreach (string key in queryString.Keys)
            {
				if (!string.IsNullOrEmpty(key) && key.StartsWith(sortKey) && key.IndexOf("(") > -1)
                {
	                string columnDescription = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
	                int colonIndex = columnDescription.IndexOf(":", StringComparison.Ordinal);
	                string columnKey = colonIndex > -1 ? columnDescription.Substring(0, colonIndex) : columnDescription;

	                var dataColumn = dataColumns?.FirstOrDefault(c => c.Key == columnKey);
	                if (dataColumn?.DataType == "time")
	                {
		                SortExpression e = new SortExpression
		                {
			                Key = columnKey + ".Hour",
			                Logic = "AND",
			                Mode = queryString[key].ToString().ToLower().StartsWith("asc") ? SortMode.Ascending : SortMode.Descending
		                };
		                expressions.Add(e);

		                e = new SortExpression
		                {
			                Key = columnKey + ".Minute",
			                Logic = "AND",
			                Mode = queryString[key].ToString().ToLower().StartsWith("asc") ? SortMode.Ascending : SortMode.Descending
		                };
		                expressions.Add(e);

		                e = new SortExpression
		                {
			                Key = columnKey + ".Second",
			                Logic = "AND",
			                Mode = queryString[key].ToString().ToLower().StartsWith("asc") ? SortMode.Ascending : SortMode.Descending
		                };
		                expressions.Add(e);
	                }
	                else
	                {
		                SortExpression e = new SortExpression();
		                e.Key = columnKey;
		                e.Logic = "AND";
		                e.Mode = queryString[key].ToString().ToLower().StartsWith("asc") ? SortMode.Ascending : SortMode.Descending;
		                expressions.Add(e);
	                }
                }
            }
        }
        #endregion
        #region Extensions
        /// <summary>
        /// 
        /// </summary>
        /// <param name="q"></param>
        /// <param name="expressions"></param>
        /// <returns></returns>
        public static IQueryable OrderBy(this IQueryable q, List<SortExpression> expressions)
        {
            string orderBy = "OrderBy";
            string orderByDescending = "OrderByDescending";
            foreach (SortExpression expr in expressions)
            {

                q = SortingExtensions.ApplyOrder(q, expr.Key, expr.Mode == SortMode.Ascending ? orderBy : orderByDescending);
                orderBy = "ThenBy";
                orderByDescending = "ThenByDescending";
            }
            return q;

        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="source"></param>
        /// <param name="property"></param>
        /// <param name="methodName"></param>
        /// <returns></returns>
        public static IQueryable ApplyOrder(IQueryable source, string property, string methodName)
        {
            string[] props = property.Split('.');
            Type Type = source.ElementType;
            ParameterExpression arg = Expression.Parameter(Type, "x");
            Expression expr = arg;
            foreach (string prop in props)
            {
                PropertyInfo pi = Type.GetProperty(prop);
                expr = Expression.Property(expr, pi);
                Type = pi.PropertyType;
            }
            Type delegateType = typeof(Func<,>).MakeGenericType(source.ElementType, Type);
            LambdaExpression lambda = Expression.Lambda(delegateType, expr, arg);

            object result = typeof(Queryable).GetMethods().Single(
                    method => method.Name == methodName
                            && method.IsGenericMethodDefinition
                            && method.GetGenericArguments().Length == 2
                            && method.GetParameters().Length == 2)
                    .MakeGenericMethod(source.ElementType, Type)
                    .Invoke(null, new object[] { source, lambda });
            return (IQueryable)result;
        }
        #endregion
    }
    #endregion //SortingExtensions
}