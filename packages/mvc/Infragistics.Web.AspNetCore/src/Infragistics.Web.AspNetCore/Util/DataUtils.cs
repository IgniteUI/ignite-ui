#region usings
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Primitives;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Threading.Tasks;

#if NET46
using Microsoft.AspNetCore.Http.Internal;
#endif

#if CLR2
using System.Runtime.Serialization.Json;
#endif
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
using System.Data;
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// utilities for converting various objects to JSON
    /// </summary>
    public class DataUtils
    {
        /// <summary>
        /// accepts iqueryable and assumes all record properties will be serialized
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <returns></returns>
        public static List<object[]> QueryableToArrays(IQueryable queryable)
        {
            List<object[]> result = new List<object[]>();
            Type recType = null;
            foreach (object record in queryable)
            {
                if (recType == null)
                {
                    recType = record.GetType();
                }
                PropertyInfo[] properties = recType.GetProperties();
                object[] r = new object[properties.Length];
                int i = 0;
                foreach (PropertyInfo prop in properties)
                {
                    r[i++] = prop.GetValue(record, null);
                    //  r[i++] = this.GetValueFast(record, recType, prop, null);
                }
                result.Add(r);
            }
            return result;
        }
        /// <summary>
        /// Get page data frame for the specific page index and page size
        /// </summary>
        /// <param name="queryable"></param>
        /// <param name="pageIndex"></param>
        /// <param name="pageSize"></param>
        /// <returns></returns>
        public static IQueryable GetDataPerPage(IQueryable queryable, int pageIndex, int pageSize)
        {
            if (queryable == null)
            {
                return null;
            }
            return queryable.Skip((pageIndex * pageSize)).Take(pageSize);
        }
        /// <summary>
        /// Get column Type for the column(specified by columnKey)
        /// </summary>
        /// <param name="queryable"></param>
        /// <param name="columnKey"></param>
        /// <returns></returns>
        public static Type GetColumnType(IQueryable queryable, string columnKey)
        {
            if (queryable == null || string.IsNullOrEmpty(columnKey))
            {
                return null;
            }
            PropertyInfo[] properties = queryable.ElementType.GetProperties();
            PropertyInfo p = properties.Where(props => props.Name == columnKey).SingleOrDefault();
            if (p == null)
            {
                return null;
            }
            return p.PropertyType;
        }

        /// <summary>
        /// converts a DataTable to a JSON in the form of a JsonResult
        /// </summary>
        /// <param name="dt"> a DataTable object </param>
        /// <returns></returns>
        public static LargeJsonResult DataTableToJSON(DataTable dt)
        {
            List<object[]> records = new List<object[]>();
            LargeJsonResult result = new LargeJsonResult(records);

            foreach (DataRow r in dt.Rows)
            {
                records.Add(r.ItemArray);
            }
            result.Value = records;
            return result;
        }
        /// <summary>
        /// convert a list of arrays of objects to a JsonResult
        /// </summary>
        /// <param name="records"></param>
        /// <returns></returns>
        public static LargeJsonResult ArraysToJSON(List<object[]> records)
        {
            LargeJsonResult result = new LargeJsonResult(records);
            result.Value = records;
            return result;
        }
        /// <summary>
        /// converts an IQueryable to JSON
        /// </summary>
        /// <param name="queryable"></param>
        /// <returns></returns>
        public static LargeJsonResult QueryableToJSON(IQueryable queryable)
        {
            List<object> records = new List<object>();

            foreach (object record in queryable)
            {
                records.Add(record);
            }
            LargeJsonResult result = new LargeJsonResult(records);
            result.Value = records;
            return result;
        }

        /// <summary>
        /// gets the string of the column that the grid can understand (number, date, bool, string) 
        /// </summary>
        /// <param name="dataType"></param>
        /// <returns></returns>
        public static string GetColumnType(Type dataType)
        {
            //process nullables! A.T. fix for bug #74566
            Type t = dataType;

            if (dataType.GetTypeInfo().IsGenericType && dataType.GetGenericTypeDefinition() == typeof(Nullable<>))
            {
                t = Nullable.GetUnderlyingType(dataType);
            }

            if (t == typeof(int) || t == typeof(float) || t == typeof(double) || t == typeof(short) || t == typeof(long) || t == typeof(decimal)
                || t == typeof(uint) || t == typeof(ushort) || t == typeof(ulong))
            {
                return "number";
            }
            else if (t == typeof(DateTime))
            {
                return "date";
            }
            else if (t == typeof(bool))
            {
                return "bool";
            }
            else
            {
                return "string";
            }
        }

        /// <summary>
        /// Gets the string of the binding that the listview can understand (number, date, bool, string, object) 
        /// </summary>
        /// <param name="dataType"></param>
        /// <returns></returns>
        public static string GetBindingType(Type dataType)
        {
            Type t = dataType;

            if (dataType.GetTypeInfo().IsGenericType && dataType.GetGenericTypeDefinition() == typeof(Nullable<>))
            {
                t = Nullable.GetUnderlyingType(dataType);
            }

            if (t == typeof(int) || t == typeof(float) || t == typeof(double) || t == typeof(short) || t == typeof(long) || t == typeof(decimal)
                || t == typeof(uint) || t == typeof(ushort) || t == typeof(ulong))
            {
                return "number";
            }
            else if (t == typeof(DateTime))
            {
                return "date";
            }
            else if (t == typeof(bool))
            {
                return "bool";
            }
            else if (t == typeof(string))
            {
                return "string";
            }
            else
            {
                return "object";
            }
        }

        /// <summary>
        /// Builds the query string depending on the request type
        /// </summary>
        /// <param name="context"></param>
        /// <returns></returns>
        public static async Task<IQueryCollection> GetQueryString(HttpContext context)
        {
            IQueryCollection queryString = context != null ? context.Request.Query : new QueryCollection();
            // extracting parameters for POST requests
            if (context != null && context.Request.Method == "POST")
            {
                var request = context.Request;
                var body = request.Body;

                string bodyAsText = await new StreamReader(request.Body).ReadToEndAsync();

                if ((bodyAsText.StartsWith("{") && bodyAsText.EndsWith("}")) ||
                    (bodyAsText.StartsWith("[") && bodyAsText.EndsWith("]")))
                {
                    var dict = JsonConvert.DeserializeObject<Dictionary<string, string>>(bodyAsText);
                    if (dict != null)
                    {
                        var dictStringVals = new Dictionary<string, StringValues>(dict.Count + queryString.Count);
                        foreach (var k in dict)
                        {
                            dictStringVals.Add(k.Key, (StringValues)k.Value);
                        }
                        queryString = queryString.Concat(dictStringVals) as IQueryCollection;
                        var mergedParameters = queryString.Concat(dictStringVals).ToDictionary(kvp => kvp.Key, kvp => kvp.Value);
                        queryString = new QueryCollection(mergedParameters);
                    }
                }
            }

            return queryString;
        }
    }
}