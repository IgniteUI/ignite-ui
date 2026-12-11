using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;

using System.Linq.Expressions;
using System.Reflection;

namespace Infragistics.Web.Mvc
{
    #region SummaryUtils
    /// <summary>
    /// summary utils 
    /// </summary>
    public class SummaryUtils
    {
       
        /// <summary>
        /// Check whether specified Type is primitive/primitives? or decimal/decimal?
        /// </summary>
        /// <param name="t"></param>
        /// <returns></returns>
        private static bool IsPrimitiveNullableDecimal(Type t)
        {
            return (t.GetTypeInfo().IsPrimitive
                    || t == typeof(int?)
                    || t == typeof(Int16?)
                    || t == typeof(Int64?)
                    || t == typeof(double?)
                    || t == typeof(float?)
                    || t == typeof(decimal?)
                    || t == typeof(decimal)
                    );
        }

        /// <summary>
        /// Calculate average according to specified Type
        /// </summary>
        /// <param name="col"></param>
        /// <param name="t"></param>
        /// <returns></returns>
        private static object Average(IQueryable col, Type t)
        {
            object ret = 0;

            if (t == typeof(int) || t == typeof(int?))
            {
                ret = col.Cast<int?>().Average();
            }
            else if (t == typeof(Int16) || t == typeof(Int16?))
            {
                ret = col.Cast<Int16?>().Average<Int16?>(x => x);
            }
            else if (t == typeof(Int64) || t == typeof(Int64?))
            {
                ret = col.Cast<Int64?>().Average();
            }
            else if (t == typeof(double) || t == typeof(double?))
            {
                ret = col.Cast<double?>().Average();
            }
            else if (t == typeof(float) || t == typeof(float?))
            {
                ret = col.Cast<float?>().Average();
            }
            else if (t == typeof(decimal) || t == typeof(decimal?))
            {
                ret = col.Cast<decimal?>().Average();
            }

            return ret;
        }

        /// <summary>
        /// Calculate sum according to specified Type
        /// </summary>
        /// <param name="col"></param>
        /// <param name="t"></param>
        /// <returns></returns>
        private static object Sum(IQueryable col, Type t)
        {
            object ret = 0;

            if (t == typeof(int) || t == typeof(int?))
            {
                ret = col.Cast<int?>().Sum();
            }
            else if (t == typeof(Int16) || t == typeof(Int16?))
            {
                ret = col.Cast<Int16?>().Sum<Int16?>(x => x);
            }
            else if (t == typeof(Int64) || t == typeof(Int64?))
            {
                ret = col.Cast<Int64?>().Sum();
            }
            else if (t == typeof(double) || t == typeof(double?))
            {
                ret = col.Cast<double?>().Sum();
            }
            else if (t == typeof(float) || t == typeof(float?))
            {
                ret = col.Cast<float?>().Sum();
            }
            else if (t == typeof(decimal) || t == typeof(decimal?))
            {
                ret = col.Cast<decimal?>().Sum();
            }

            return ret;
        }

        /// <summary>
        /// Calculate Max for the specified column and Type
        /// </summary>
        /// <param name="col"></param>
        /// <param name="t">The data type of the source data.</param>
        /// <param name="dataType">The data type which comes from the client.</param>
        /// <returns></returns>
        private static object Max(IQueryable col, Type t, string dataType)
        {
            object ret = 0;

            if (t == typeof(int) || t == typeof(int?))
            {
                ret = col.Cast<int?>().Max();
            }
            else if (t == typeof(Int16) || t == typeof(Int16?))
            {
                ret = col.Cast<Int16?>().Max<Int16?>(x => x);
            }
            else if (t == typeof(Int64) || t == typeof(Int64?))
            {
                ret = col.Cast<Int64?>().Max();
            }
            else if (t == typeof(double) || t == typeof(double?))
            {
                ret = col.Cast<double?>().Max();
            }
            else if (t == typeof(float) || t == typeof(float?))
            {
                ret = col.Cast<float?>().Max();
            }
            else if (t == typeof(decimal) || t == typeof(decimal?))
            {
                ret = col.Cast<decimal?>().Max();
            }
            else if (t == typeof(DateTime) || t == typeof(DateTime?))
            {
	            IQueryable<DateTime?> cols = col.Cast<DateTime?>();
	            if (dataType == "time" && cols.Any())
	            {
		            TimeSpan maxTime = cols.Max(c => c.Value.TimeOfDay);
		            ret = cols.First(c => c.Value.TimeOfDay == maxTime);
	            }
	            else
	            {
		            ret = col.Cast<DateTime?>().Max();
	            }
            }

            return ret;
        }

	    /// <summary>
	    /// Calculate Min for the specified column and type
	    /// </summary>
	    /// <param name="col"></param>
	    /// <param name="t">The data type of the source data.</param>
	    /// <param name="dataType">The data type which comes from the client.</param>
	    /// <returns></returns>
	    private static object Min(IQueryable col, Type t, string dataType)
        {
            object ret = 0;

            if (t == typeof(int) || t == typeof(int?))
            {
                ret = col.Cast<int?>().Min();
            }
            else if (t == typeof(Int16) || t == typeof(Int16?))
            {
                ret = col.Cast<Int16?>().Min<Int16?>(x => x);
            }
            else if (t == typeof(Int64) || t == typeof(Int64?))
            {
                ret = col.Cast<Int64?>().Min();
            }
            else if (t == typeof(double) || t == typeof(double?))
            {
                ret = col.Cast<double?>().Min();
            }
            else if (t == typeof(float) || t == typeof(float?))
            {
                ret = col.Cast<float?>().Min();
            }
            else if (t == typeof(decimal) || t == typeof(decimal?))
            {
                ret = col.Cast<decimal?>().Min();
            }
            else if (t == typeof(DateTime) || t == typeof(DateTime?)) {
	            IQueryable<DateTime?> cols = col.Cast<DateTime?>();
	            if (dataType == "time" && cols.Any())
	            {
		            TimeSpan minTime = cols.Min(c => c.Value.TimeOfDay);
		            ret = cols.First(c => c.Value.TimeOfDay == minTime);
	            }
	            else
	            {
		            ret = cols.Min();
	            }
            }

            return ret;
        }

	    /// <summary>
	    /// calculates a summary on a data source using LINQ
	    /// </summary>
	    /// <param name="ds"></param>
	    /// <param name="func"></param>
	    /// <param name="key"></param>
	    /// <param name="dataType"></param>
	    /// <returns></returns>
	    public static object Calculate(IQueryable ds, SummaryFunction? func, string key, string dataType)
        {
            SummaryFunction funcVal = func == null ? SummaryFunction.Count : func.Value;
            return SummaryUtils.Calculate(ds, funcVal.ToString().ToLower(), key, dataType);
        }

	    /// <summary>
	    /// calculates a summary on a data source using LINQ
	    /// </summary>
	    /// <param name="ds"></param>
	    /// <param name="func"></param>
	    /// <param name="key"></param>
	    /// <param name="dataType"></param>
	    /// <returns></returns>
	    public static object Calculate(IQueryable ds, string func, string key, string dataType)
        {
            object ret = 0;

            string funcVal = string.IsNullOrEmpty(func) ? "count" : func.ToLower();
            Type t;
            
            switch (funcVal)
            {
                case "avg":
                    {
                        IQueryable col = ds.Select(key);
                        t = col.ElementType;
                        
                        if (SummaryUtils.IsPrimitiveNullableDecimal(t))
                        {
                            ret = SummaryUtils.Average(col, t);
                        }
                        break;
                    }
                case "min":
                    {
                        // M.H. 3 Oct. 2011 Fix for bug #89645
                        //IQueryable col = ds.Select(key, new object[] { });
                        IQueryable col = ds.Select(key);
                        t = col.ElementType;
                        if (SummaryUtils.IsPrimitiveNullableDecimal(t) 
                            || t == typeof(DateTime) || t == typeof(DateTime?))
                        {
	                        ret = SummaryUtils.Min(col, t, dataType);
                        }
                        break;
                    }
                case "count":
                    {
                        //IQueryable<object> col = ds.Select(key, new object[] { }).Cast<object>();
                        ret = ds.Count();
                        break;
                    }
                case "max":
                    {
                        // M.H. 3 Oct. 2011 Fix for bug #89645
                        //IQueryable col = ds.Select(key, new object[] { });
                        IQueryable col = ds.Select(key);

                        t = col.ElementType;
                        if (SummaryUtils.IsPrimitiveNullableDecimal(t)
                            || t == typeof(DateTime) || t == typeof(DateTime?))
                        {
	                        ret = SummaryUtils.Max(col, t, dataType);
                        }
                        break;
                    }
                case "sum":
                    {
                        //IQueryable col = ds.Select(key, new object[] { });
                        IQueryable col = ds.Select(key);
                        t = col.ElementType;
                        if (SummaryUtils.IsPrimitiveNullableDecimal(t))
                        {
                            ret = SummaryUtils.Sum(col, t);
                        }
                        break;
                    }
                default:
                    break;
            }



            return ret;
        }

    }
    #endregion //SummaryUtils
}