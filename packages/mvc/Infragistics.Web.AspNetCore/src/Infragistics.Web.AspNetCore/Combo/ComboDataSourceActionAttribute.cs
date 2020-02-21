#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Primitives;
#endregion

namespace Infragistics.Web.Mvc
{
    #region ComboDataSourceActionAttribute
    /// <summary>
    /// this is an attribute class which extends the mvc FilterAttribute. It should be put on top of the controller method
    /// that should return JSON (even though in the user code it will return Action Result).
    /// The idea of this filter is to transform the ActionResult into a JsonResult instance, taking into account filtering Request params.
    /// Since MVC doesn't have ViewState, we will need to infer all the features from the request itself, that's 
    /// the only information we have regarding any previous state. 
    /// </summary>
    public class ComboDataSourceActionAttribute : ActionFilterAttribute, IActionFilter
    {
        #region Members
        private bool CaseSensitive = true;
        private bool IsString = false;
        private string ColumnKey = null;
        #endregion

        #region Implementation of the MVC Filter
        /// <summary>
        /// intercepts the controller call, and transforms the action result into a json result. 
        /// </summary>
        /// <param name="filterContext"></param>
        public override void OnActionExecuted(ActionExecutedContext filterContext)
        {
            if (filterContext == null || !AjaxRequestExtensions.IsAjaxRequest(filterContext.HttpContext.Request))
                return;
            var result = filterContext.Result as ViewResult;
            if (result == null)
            {
                return;
            }
            object val = result.ViewData.Model;
            IEnumerable data = val as IEnumerable;
            if (val is string)
                return;
            // since this is MVC and we don't have any info about the View, we are going to assume filtering is passed in the request
            // return "type" should be JSON
            ComboModel model = new ComboModel();
            IQueryCollection queryString = filterContext.HttpContext.Request.Query;
            model.CompactData = queryString["compact"].Count > 0;
            StringValues prop = queryString["valueKey"];
            if (prop.Count > 0)
                model.TextKey = model.ValueKey = prop[0];
            prop = queryString["textKey"];
            if (prop.Count > 0)
                model.TextKey = prop[0];
            prop = queryString["cascade"];
            //if (prop is string)
            //    model.CascadingSettings.ParentComboKey = (string)prop;
            string[] filters = this.GetFilters(queryString);
            int totalCountAll = -1;
            if (filters == null || data == null)
                model.DataSource = data;
            else
            {
                this.CaseSensitive = true;
                this.IsString = false;
                bool primitive = false;
                bool hasItems = false;
                PropertyInfo childProp = null;
                foreach (object record in data)
                {
                    if (childProp == null)
                    {
                        if (record == null)
                            continue;
                        hasItems = true;
                        Type t = record.GetType();
                        if (record is string || t.GetTypeInfo().IsPrimitive)
                        {
                            this.IsString = true;
                            primitive = true;
                            // disable compact-data-transformation
                            model.CompactData = false;
                            // use same auto-column-key as client igCombo
                            model.ValueKey = "x";
                            this.CaseSensitive = queryString["toLower"].Count == 0;
                            break;
                        }
                        childProp = t.GetProperty(model.TextKey);
                    }
                    object text = (childProp == null) ? null : childProp.GetValue(record, new object[] { });
                    if (text != null)
                    {
                        if (text is string)
                        {
                            this.IsString = true;
                            this.CaseSensitive = queryString["toLower"].Count == 0;
                        }
                        break;
                    }
                }
                // Z.K. November 2, 2015 - Unhandled exception is thrown when no data is bound and a character is typed
                if (!hasItems)
                    data = new List<object>();
                IQueryable queryable = null;
                if (primitive)
                {
                    // copy primitive array to the array of objects
                    List<ComboPrimitiveFilterItem> list = new List<ComboPrimitiveFilterItem>();
                    foreach (object item in data)
                    {
                        if (item != null)
                            list.Add(new ComboPrimitiveFilterItem(item));
                    }
                    queryable = list.AsQueryable();
                }
                else
                {
                    try
                    {
                        queryable = data.AsQueryable();
                    }
                    catch (Exception)
                    {
                        queryable = data as IQueryable;
                    }
                }
                if (queryable == null)
                    model.DataSource = data;
                else
                {
                    totalCountAll = queryable.Count();
                    model.DataSource = this.TransformDataSource(filters, model, queryable);
                }
            }
            model.totalCountAll = totalCountAll;
            model.AdjustData(queryString);
            // create JSON, which represents data
            filterContext.Result = model.DataView;
        }
        /// <summary>
        /// implementation of the ActionExecuting event 
        /// </summary>
        /// <param name="filterContext"></param>
        public override void OnActionExecuting(ActionExecutingContext filterContext)
        {
        }
        #endregion

        #region TransformDataSource
        // Implementation for filtering on the data source level. When transformDataSource is called, the filtering feature
        // analyzes the query string and then applies a LINQ Where clause on the IQueryable data source, also translating 
        // filtering expression objects to a LINQ where predicate
        private IQueryable TransformDataSource(string[] filters, ComboModel combo, IQueryable queryable)
        {
            List<FilterExpression> expressions = new List<FilterExpression>();
            // Handle multiple filters for the same column 
            for (int i = 0; i < filters.Length; i++)
            {
                int end = filters[i].IndexOf("(");
                if (end < 0)
                    break;
                FilterExpression e = new FilterExpression();
                e.Logic = "OR";
                e.Key = this.ColumnKey;
                e.Column = new GridColumn();
                string cond = e.Condition = filters[i].Substring(0, end);
                if (!this.IsString && (cond.Equals("contains") || cond.Equals("equals") || cond.Equals("startsWith") ||
                    cond.Equals("endsWith") || cond.Equals("doesNotContain") || cond.Equals("doesNotEqual")))
                    return queryable;
                string tmp = filters[i].Substring(filters[i].IndexOf("("));
                int index = tmp.IndexOf("(");
                if (index >= 0)
                {
                    tmp = tmp.Remove(index, 1);
                    index = tmp.LastIndexOf(")");
                    if (index >= 0)
                        tmp = tmp.Remove(index, 1);
                }
                e.Expr = tmp;
                expressions.Add(e);
            }
            if (expressions.Count > 0)
            {
                string predicate = this.BuildPredicate(expressions);
                if (!string.IsNullOrEmpty(predicate))
                    queryable = queryable.Where(predicate, new object[0]);
            }
            return queryable;
        }
        #endregion

        #region BuildPredicate
        /// <summary>
        /// converts a list of filtering expressions into a LINQ predicate 
        /// </summary>
        /// <param name="expressions"></param>
        /// <returns></returns>
        internal string BuildPredicate(List<FilterExpression> expressions)
        {
            StringBuilder builder = new StringBuilder();
            int count = 0;

            DateTime dt = DateTime.Now;
            DateTime now = DateTime.Now;
            int currentYear = now.Year;
            int currentMonth = now.Month;
            int currentDay = now.Day;

            foreach (FilterExpression e in expressions)
            {
                if (count > 0 && count <= expressions.Count - 1)
                    builder.Append(" OR ");
                string expr = this.CaseSensitive == true ? e.Expr : e.Expr.ToLower();
                expr = System.Uri.UnescapeDataString(expr);
                // if condition is Equals, DoesNotEqual, Contains, StartsWith, EndsWith, DoesNotContain, escape special characters such as " !
                if (expr.Contains("\""))
                    expr = expr.Replace("\"", "");
                if (e.Column.DataType == "date")
                {
                    // convert the string coming from the client to a .NET Date object. the Client sends UTC ms ! 
                    // this shouldn't be done for expressions that do not require an entry ! 
                    if (!string.IsNullOrEmpty(e.Expr))
                    {
                        try
                        {
                            dt = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc).AddMilliseconds(double.Parse(e.Expr)).ToUniversalTime();
                        }
                        catch
                        {
                            // invalid date entry, don't return any matches because there aren't any. 
                            if (e.Column.Nullable)
                            {
                                return builder.Append(e.Key + ".Value == DateTime.MaxValue").ToString();
                            }
                            else
                            {
                                return builder.Append(e.Key + " == DateTime.MaxValue").ToString();
                            }
                        }
                    }
                }

                if (e.Condition.ToLower() == "StartsWith".ToLower())
                {
                    builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".ToLower()" : "") + ".StartsWith(\"" + expr + "\")");
                }
                else if (e.Condition.ToLower() == "Contains".ToLower())
                {
                    builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".ToLower()" : "") + ".Contains(\"" + expr + "\")");
                }
                else if (e.Condition.ToLower() == "EndsWith".ToLower())
                {
                    builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".ToLower()" : "") + ".EndsWith(\"" + expr + "\")");
                }
                else if (e.Condition.ToLower() == "Equals".ToLower())
                {
                    if (e.Column.DataType == "numeric" || e.Column.DataType == "number")
                    {
                        builder.Append(e.Key + " == " + expr);
                    }
                    else
                    {
                        builder.Append(e.Key + " != null AND " + e.Key + ((this.CaseSensitive != true) ? ".ToLower()" : "") + " == \"" + expr + "\"");
                    }
                }
                else if (e.Condition.ToLower() == "DoesNotEqual".ToLower())
                {
                    if (e.Column.DataType == "numeric" || e.Column.DataType == "number")
                    {
                        builder.Append("(" + e.Key + " == null OR " + e.Key + " != " + expr + ")");
                    }
                    else
                    {
                        builder.Append("(" + e.Key + " == null OR " + e.Key + " == \"\" OR " + e.Key + ((this.CaseSensitive != true) ? ".ToLower()" : "") + " != \"" + expr + "\")");
                    }
                }
                else if (e.Condition.ToLower() == "DoesNotContain".ToLower())
                {
                    builder.Append("(" + e.Key + " == null OR " + e.Key + " == \"\" OR ! " + e.Key + (this.CaseSensitive != true ? ".ToLower()" : "") + ".Contains(\"" + expr + "\"))");
                }
                else if (e.Condition.ToLower() == "LessThan".ToLower())
                {
                    builder.Append(e.Key + " < " + expr);
                }
                else if (e.Condition.ToLower() == "GreaterThan".ToLower())
                {
                    builder.Append(e.Key + " > " + expr);
                }
                else if (e.Condition.ToLower() == "LessThanOrEqualTo".ToLower())
                {
                    builder.Append(e.Key + " <= " + expr);
                }
                else if (e.Condition.ToLower() == "GreaterThanOrEqualTo".ToLower())
                {
                    builder.Append(e.Key + " >= " + expr);
                }
                else if (e.Condition.ToLower() == "NotNull".ToLower())
                {
                    builder.Append(e.Key + " != null");
                }
                else if (e.Condition.ToLower() == "Null".ToLower())
                {
                    builder.Append(e.Key + " == null");
                }
                else if (e.Condition.ToLower() == "Empty".ToLower())
                {
                    if (e.Column.DataType == "number" || e.Column.DataType == "date" || e.Column.DataType == "bool")
                    {
                        builder.Append(e.Key + " == null");
                    }
                    else
                    {
                        builder.Append("(" + e.Key + " == null OR " + e.Key + " == \"\")");
                    }
                }
                else if (e.Condition.ToLower() == "NotEmpty".ToLower())
                {
                    if (e.Column.DataType == "number" || e.Column.DataType == "date" || e.Column.DataType == "bool")
                    {
                        builder.Append(e.Key + " != null");
                    }
                    else
                    {
                        builder.Append(e.Key + " != \"\" AND " + e.Key + " != null");
                    }
                }
                // bool filters support
                else if (e.Condition.ToLower() == "True".ToLower())
                {
                    builder.Append(e.Key + " == true");
                }
                else if (e.Condition.ToLower() == "False".ToLower())
                {
                    builder.Append(e.Key + " == false");
                }
                // date filters support
                else if (e.Condition.ToLower() == "On".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append("(" + e.Key + ".Value.Day == " + dt.Day + " AND " + e.Key +
                             ".Value.Year == " + dt.Year + " AND " + e.Key + ".Value.Month == " + dt.Month + ")");
                    }
                    else
                    {
                        builder.Append("(" + e.Key + ".Day == " + dt.Day + " AND " + e.Key +
                         ".Year == " + dt.Year + " AND " + e.Key + ".Month == " + dt.Month + ")");
                    }
                }
                else if (e.Condition.ToLower() == "NotOn".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append("(" + e.Key + " == null OR " + "!(" + e.Key + ".Value.Day == " + dt.Day + " AND " + e.Key +
                             ".Value.Year == " + dt.Year + " AND " + e.Key + ".Value.Month == " + dt.Month + "))");
                    }
                    else
                    {
                        builder.Append("(" + e.Key + " == null OR " + "!(" + e.Key + ".Day == " + dt.Day + " AND " + e.Key +
                         ".Year == " + dt.Year + " AND " + e.Key + ".Month == " + dt.Month + ")");
                    }
                }
                else if (e.Condition.ToLower() == "After".ToLower() && e.Column.DataType == "date")
                {
                    // 1. compare years. 
                    // 2. compare months, same years
                    // 3. compare date, same month and year
                    if (e.Column.Nullable)
                    {
                        builder.Append("(" + e.Key + ".Value.Year > " + dt.Year + " OR (" +
                             e.Key + ".Value.Month > " + dt.Month + " AND " + e.Key + ".Value.Year == " + dt.Year + ") OR (" +
                             e.Key + ".Value.Day > " + dt.Day + " AND " + e.Key + ".Value.Year == " + dt.Year + " AND " +
                             e.Key + ".Value.Month == " + dt.Month + "))");

                    }
                    else
                    {
                        builder.Append("(" + e.Key + ".Year > " + dt.Year + " OR (" +
                             e.Key + ".Month > " + dt.Month + " AND " + e.Key + ".Year == " + dt.Year + ") OR (" +
                             e.Key + ".Day > " + dt.Day + " AND " + e.Key + ".Year == " + dt.Year + " AND " +
                             e.Key + ".Month == " + dt.Month + "))");
                    }
                }
                else if (e.Condition.ToLower() == "Before".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append("(" + e.Key + ".Value.Year < " + dt.Year + " OR (" +
                             e.Key + ".Value.Month < " + dt.Month + " AND " + e.Key + ".Value.Year == " + dt.Year + ") OR (" +
                             e.Key + ".Value.Day < " + dt.Day + " AND " + e.Key + ".Value.Year == " + dt.Year + " AND " +
                             e.Key + ".Value.Month == " + dt.Month + "))");

                    }
                    else
                    {
                        builder.Append("(" + e.Key + ".Year < " + dt.Year + " OR (" +
                             e.Key + ".Month < " + dt.Month + " AND " + e.Key + ".Year == " + dt.Year + ") OR (" +
                             e.Key + ".Day < " + dt.Day + " AND " + e.Key + ".Year == " + dt.Year + " AND " +
                             e.Key + ".Month == " + dt.Month + "))");
                    }
                }
                else if (e.Condition.ToLower() == "Today".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append("(" + e.Key + ".Value.Day == " + currentDay + " AND " + e.Key +
                             ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + currentMonth + ")");
                    }
                    else
                    {
                        builder.Append("(" + e.Key + ".Day == " + currentDay + " AND " + e.Key +
                         ".Year == " + currentYear + " AND " + e.Key + ".Month == " + currentMonth + ")");
                    }
                }
                else if (e.Condition.ToLower() == "Yesterday".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append("(" + e.Key + ".Value.Day == " + (currentDay - 1) + " AND " + e.Key +
                             ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + currentMonth + ")");
                    }
                    else
                    {
                        builder.Append("(" + e.Key + ".Day == " + (currentDay - 1) + " AND " + e.Key +
                         ".Year == " + currentYear + " AND " + e.Key + ".Month == " + currentMonth + ")");
                    }
                }
                else if (e.Condition.ToLower() == "ThisMonth".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append("(" + e.Key + ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + currentMonth + ")");
                    }
                    else
                    {
                        builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + currentMonth + ")");
                    }
                }
                else if (e.Condition.ToLower() == "LastMonth".ToLower() && e.Column.DataType == "date")
                {
                    if (currentMonth == 0)
                    {
                        if (e.Column.Nullable)
                        {
                            builder.Append("(" + e.Key + ".Value.Year == " + (currentYear - 1) + " AND " + e.Key + ".Value.Month ==  11)");
                        }
                        else
                        {
                            builder.Append("(" + e.Key + ".Year == " + (currentYear - 1) + " AND " + e.Key + ".Month == 11)");
                        }
                    }
                    else
                    {
                        if (e.Column.Nullable)
                        {
                            builder.Append("(" + e.Key + ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + (currentMonth - 1) + ")");
                        }
                        else
                        {
                            builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + (currentMonth - 1) + ")");
                        }
                    }
                }
                else if (e.Condition.ToLower() == "NextMonth".ToLower() && e.Column.DataType == "date")
                {
                    if (currentMonth == 11)
                    {
                        if (e.Column.Nullable)
                        {
                            builder.Append("(" + e.Key + ".Value.Year == " + (currentYear + 1) + " AND " + e.Key + ".Value.Month == 0)");
                        }
                        else
                        {
                            builder.Append("(" + e.Key + ".Year == " + (currentYear + 1) + " AND " + e.Key + ".Month == 0)");
                        }
                    }
                    else
                    {
                        if (e.Column.Nullable)
                        {
                            builder.Append("(" + e.Key + ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + (currentMonth + 1) + ")");
                        }
                        else
                        {
                            builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + (currentMonth + 1) + ")");
                        }
                    }
                }
                else if (e.Condition.ToLower() == "ThisYear".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append(e.Key + ".Value.Year == " + currentYear);
                    }
                    else
                    {
                        builder.Append(e.Key + ".Year == " + currentYear);
                    }
                }
                else if (e.Condition.ToLower() == "LastYear".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append(e.Key + ".Value.Year == " + (currentYear - 1));
                    }
                    else
                    {
                        builder.Append(e.Key + ".Year == " + (currentYear - 1));
                    }
                }
                else if (e.Condition.ToLower() == "NextYear".ToLower() && e.Column.DataType == "date")
                {
                    if (e.Column.Nullable)
                    {
                        builder.Append(e.Key + ".Value.Year == " + (currentYear + 1));
                    }
                    else
                    {
                        builder.Append(e.Key + ".Year == " + (currentYear + 1));
                    }
                }
                else if (e.Column.DataType == "date")
                {
                    throw new Exception(SR.GetString("DateColumn_ButDateFilterConditionInvalid"));
                }
                count++;
            }
            return builder.ToString();
        }
        #endregion

        #region GetFilters
        private string[] GetFilters(IQueryCollection queryString)
        {
			foreach (string key in queryString.Keys)
			{
				if (!string.IsNullOrEmpty(key) && key.StartsWith("filter("))
				{
					string columnDescription = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
					int colonIndex = columnDescription.IndexOf(":", StringComparison.Ordinal);
					this.ColumnKey = colonIndex > -1 ? columnDescription.Substring(0, colonIndex) : columnDescription;
					// string[] filters = queryString[key].Split(',');
					Regex filtersRegex = new Regex(@"[a-z]+\(.*?\)", RegexOptions.IgnoreCase);
					MatchCollection m = filtersRegex.Matches(queryString[key]);
					string[] filters = new string[m.Count];
					int i = 0;
					foreach (Match capture in m)
					{
						filters[i] = capture.Value;
						i++;
					}
					if (filters.Length == 0 || (filters.Length == 1 && filters[0].Length == 0))
						return null;
					return filters;
				}
			}
			return null;
		}
        #endregion
    }
    #endregion

    #region ComboPrimitiveFilterItem
    // class used to replace primitive items in data by this object
    // the property "x" should be the same as auto-column-key as client generated by igCombo
    internal class ComboPrimitiveFilterItem
    {
        public string x { get; set; }
        internal ComboPrimitiveFilterItem(object item)
        {
            this.x = item.ToString();
        }
    }
    #endregion
}