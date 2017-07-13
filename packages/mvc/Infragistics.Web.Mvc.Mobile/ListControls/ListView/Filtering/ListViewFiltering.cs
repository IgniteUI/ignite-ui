#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Text.RegularExpressions;
using System.Text;
using System.Web;
using System.Globalization;
using System.IO;
using Microsoft.CSharp;
using System.CodeDom;
#endregion usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewFiltering
    /// <summary>
    /// Describes the list view filtering feature 
    /// </summary>
	public class ListViewFiltering : ListViewFeature
    {
        #region Constants
        /// <summary>
        /// default URL Filter key to encode in the GET request
        /// </summary>
        public const string DEFAULT_FILTER_KEY = "filter";
		/// <summary>
		/// filter logic url key (AND or OR logic) 
		/// </summary>
		private const string DEFAULT_FILTERLOGIC_KEY = "filterLogic";

		#region Extra parameter strings
		// if any of these are changed, the logic in _encodeExtraParams in filtering widget needs to change
		/// <summary>
		/// The key for the all condition in the GET request
		/// </summary>
		public const string DEFAULT_ALL_CONDITION_KEY = "allCondition";
		/// <summary>
		/// The key for the all value in the GET request
		/// </summary>
		public const string DEFAULT_ALL_VALUE_KEY = "allValue";
		/// <summary>
		/// The key for whether to keep or get rid of dividers in the GET request
		/// </summary>
		private const string DEFAULT_DIVIDERS_LOGIC_KEY = "dividers";
		#endregion
		#endregion

		#region Constructor
		/// <summary>
        /// filtering constructor 
        /// </summary>
        public ListViewFiltering()
        {
            this.Presets = new List<FilteringPreset>();
            this.FilterExprUrlKey = ListViewFiltering.DEFAULT_FILTER_KEY;

            SetString("name", "Filtering");

        }
        #endregion

        #region Public Properties
        /// <summary>
        /// a list of preset objects that define filtered states
        /// </summary>
        public List<FilteringPreset> Presets 
        {
			get { return GetIEnumerable<List<FilteringPreset>>("presets"); }
			set { SetIEnumerable("presets", value); }
        }


        /// <summary>
        /// url key for the filter feature to encode in the request
        /// </summary>
        public string FilterExprUrlKey 
        {
            get { return GetString("filterExprUrlKey"); }
            set { SetString("filterExprUrlKey", value); }
        }

		/// <summary>
		/// enables/disables case sensitivity. Default is true
		/// </summary>
		public bool? CaseSensitive
		{
			get { return GetBool("caseSensitive"); }
			set { SetBool("caseSensitive", value); }
		}

        /// <summary>
        /// operation type specifically for filtering
        /// </summary>
        public OpType? Type 
        {
            get { return GetString("type") == null ? null : (OpType?)Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }

		/// <summary>
		/// Whether to enable the search bar in the tray
		/// </summary>
		public bool? SearchBarEnabled
		{
			get { return GetBool("searchBarEnabled"); }
			set { SetBool("searchBarEnabled", value); }
		}

		/// <summary>
		/// A list of the fields in the source to allow end user keyword search configuration.
		/// </summary>
		public List<SearchBarField> SearchBarFields
		{
			get { return GetIEnumerable<List<SearchBarField>>("searchBarFields"); }
			set { SetIEnumerable("searchBarFields", value); }
		}

        /// <summary>
		/// The field to search through for keyword search.  When empty, it will search all the fields.
        /// </summary>
		public string SearchBarFieldName 
        {
			get { return GetString("searchBarFieldName"); }
			set { SetString("searchBarFieldName", value); }
        }


		/// <summary>
		/// Predefined (initial) filtering condition for the search box. Default is contains. Filtering conditions are:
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
		/// </summary>
		public string SearchBarCondition
		{
			get { return GetString("searchBarCondition"); }
			set { SetString("searchBarCondition", value); }
		}

		/// <summary>
		/// The condition to use when switching keyword search back to all fields.  Should be a string filter:
		/// contains
		/// startsWith
		/// endsWith
		/// doesNotContain
		/// equals
		/// doesNotEqual
		/// </summary>
		public string SearchBarAllFieldsCondition
		{
			get { return GetString("searchBarAllFieldsCondition"); }
			set { SetString("searchBarAllFieldsCondition", value); }
		}

		/// <summary>
		/// The placeholder to display in the search bar when it is empty
		/// </summary>
		public string SearchBarPlaceHolder
		{
			get { return GetString("searchBarPlaceHolder"); }
			set { SetString("searchBarPlaceHolder", value); }
		}

		/// <summary>
		/// The text that is displayed above the filter presets
		/// </summary>
		public string FilterPresetsLabel
		{
			get { return GetString("filterPresetsLabel"); }
			set { SetString("filterPresetsLabel", value); }
		}

		/// <summary>
		/// The index of the preset to start with selected; "default" for all.
		/// </summary>
		public string FilterState
		{
			get { return GetString("filterState"); }
			set { SetString("filterState", value); }
		}

		#region FilteredFields
		/// <summary>
		/// A list of the filtered fields for this preset
		/// </summary>
		public List<ListViewFilteredField> FilteredFields
		{
			get { return GetIEnumerable<List<ListViewFilteredField>>("filteredFields"); }
			set { SetIEnumerable("filteredFields", value); }
		}
		#endregion // FilteredFields
        
        #endregion


        #region TransformDataSource
        /// <summary>
        /// Implementation for filtering on the data source level. When transformDataSource is called, the filtering feature
        /// analyzes the query string and then applies a LINQ Where clause on the IQueryable data source, also translating 
        /// filtering expression objects to a LINQ where predicate
        /// </summary>
        /// <param name="queryString"></param>
		/// <param name="listView"></param>
        /// <param name="queryable"></param>
		public override void TransformDataSource(NameValueCollection queryString, IListViewModel listView, out IQueryable queryable)
        {
            string layout = queryString["layout"];
			if ((layout == null && listView is IListViewChildLayoutModel)
				|| (layout != null && listView is IListViewChildLayoutModel && layout != ((IListViewChildLayoutModel)listView).Key))
            {
				queryable = (IQueryable)listView.DataSource;
                return;
            }
			List<ListViewFilterExpression> expressions = new List<ListViewFilterExpression>();
			List<ListViewFilterExpression> initialExpressions = new List<ListViewFilterExpression>();
			if (layout == null && this.Type == OpType.Remote)
			{
				this.BuildInitialExpressions(listView, initialExpressions);
			}
			string dividers = queryString[DEFAULT_DIVIDERS_LOGIC_KEY];
			string allCondition = queryString[DEFAULT_ALL_CONDITION_KEY];
			string allValue = queryString[DEFAULT_ALL_VALUE_KEY];
			if (dividers == "keep")
			{
				ListViewFilterExpression e = new ListViewFilterExpression();
				e.Logic = "or";
				e.Key = listView.Bindings.IsDividerKey;
				e.Condition = "True";
				e.Expr = "true";
				expressions.Add(e);
			}
			else if (dividers == "out")
			{
				ListViewFilterExpression e = new ListViewFilterExpression();
				e.Logic = "and";
				e.Key = listView.Bindings.IsDividerKey;
				e.Condition = "False";
				e.Expr = "false";
				expressions.Add(e);
			}
            // check the query string for sorting expressions
			int count = 0;
            foreach (string key in queryString.Keys)
            {
				if (!string.IsNullOrEmpty(key) && key.StartsWith(this.FilterExprUrlKey + "("))
				{
					string fieldKey = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
					string logic = "AND";

					if (queryString[DEFAULT_FILTERLOGIC_KEY] != null && (queryString[DEFAULT_FILTERLOGIC_KEY].ToLower() == "and" || queryString[DEFAULT_FILTERLOGIC_KEY].ToLower() == "or"))
					{
						logic = queryString[DEFAULT_FILTERLOGIC_KEY];
					}

					if (!listView.Bindings.AllKeys.Contains(fieldKey))
					{
						throw new Exception(SR.GetString("ListView_NoBindingKey") + " " + fieldKey);
					}

					// string[] filters = queryString[key].Split(',');
					Regex filtersRegex = new Regex(@"[a-z]+\(.*?\)", RegexOptions.IgnoreCase);
					MatchCollection m = filtersRegex.Matches(queryString[key]);
					// filtersRegex.Split(queryString[key]
					string[] filters = new string[m.Count];
					int i = 0;
					foreach (Match capture in m)
					{
						filters[i] = capture.Value;
						i++;
					}

					// Handle multiple filters for the same column 
					for (i = 0; i < filters.Length; i++)
					{
						ListViewFilterExpression e = new ListViewFilterExpression();
						e.Logic = logic;
						e.Key = fieldKey;
						e.Condition = filters[i].Substring(0, filters[i].IndexOf("("));
						if ((filters[i].StartsWith("contains()") || filters[i].StartsWith("equals()") || filters[i].StartsWith("startsWith()")
								|| filters[i].StartsWith("endsWith()") || filters[i].StartsWith("doesNotContain()") || filters[i].StartsWith("doesNotEqual()")
							)
							&& (e.Condition != "null" && e.Condition != "notNull" && e.Condition != "empty" && e.Condition != "notEmpty")
							&& (e.Condition != "today" && e.Condition != "yesterday" && e.Condition != "thisMonth" && e.Condition != "nextMonth"
							&& e.Condition != "lastMonth" && e.Condition != "thisYear" && e.Condition != "nextYear" && e.Condition != "lastYear")
							)
						{
							continue;
						}
						else
						{
							string tmp = filters[i].Substring(filters[i].IndexOf("("));
							//  e.Expr = filters[i].Substring(filters[i].IndexOf("(")).Replace("(", "").Replace(")", "");
							e.Expr = StringExtensions.ReplaceFirst(tmp, "(", "");
							e.Expr = StringExtensions.ReplaceLast(e.Expr, ")", "");
						}
						if (count == 0 && i == 0 && !string.IsNullOrEmpty(dividers))
						{
							e.Paren = ParenLogic.Start;
							if (dividers == "keep")
								e.Logic = "or";
							else if (dividers == "out")
								e.Logic = "and";
						}
						expressions.Add(e);
					}
					++count;
				}
            }
			int allCount = 0;
			bool needClosing = false;
			if (!string.IsNullOrEmpty(allCondition))
			{
				foreach (string bindingKey in listView.Bindings.AllKeys)
				{
					if (bindingKey == listView.Bindings.IsDividerKey)
						continue;
					ListViewFilterExpression e = new ListViewFilterExpression();
					string logic = "AND";
					if (queryString[DEFAULT_FILTERLOGIC_KEY] != null && (queryString[DEFAULT_FILTERLOGIC_KEY].ToLower() == "and" || queryString[DEFAULT_FILTERLOGIC_KEY].ToLower() == "or"))
					{
						logic = queryString[DEFAULT_FILTERLOGIC_KEY];
					}
					e.Logic = allCount == 0 ? logic : "or";
					if (allCount == 0 && e.Logic.ToLower() == "and")
					{
						e.Paren = ParenLogic.Start;
						needClosing = true;
					}
					e.Key = bindingKey;
					e.Condition = allCondition;
					e.Expr = allValue;
					if (listView.Bindings.GetDataType(bindingKey) == "date")
					{
						DateTime actualDate;
						if (DateTime.TryParse(allValue, out actualDate))
							e.DateValue = actualDate;
					}
					expressions.Add(e);
					allCount++;
				}
				if (needClosing)
				{
					if (expressions.Last().Paren == ParenLogic.Start)
						expressions.Last().Paren = ParenLogic.Both;
					else
						expressions.Last().Paren = ParenLogic.End;
				}
			}
            if (expressions.Count > 0)
            {
				if (!string.IsNullOrEmpty(dividers))
				{
					if (expressions.Last().Paren == ParenLogic.Start)
						expressions.Last().Paren = ParenLogic.Both;
					else if (expressions.Last().Paren == ParenLogic.End)
						expressions.Last().Paren = ParenLogic.DoubleEnd;
					else
					expressions.Last().Paren = ParenLogic.End;
				}
				// queryable = ((IQueryable)listView.DataSource).Where(expressions);
				string predicate = this.BuildPredicate(expressions, listView);
                if (string.IsNullOrEmpty(predicate))
                {
					queryable = ((IQueryable)listView.DataSource);
                }
                else
                {
					queryable = ((IQueryable)listView.DataSource).Where(predicate, new object[0]);
				}
            }
			else if (initialExpressions.Count > 0)
			{
				string predicate = this.BuildPredicate(initialExpressions, listView);
				if (string.IsNullOrEmpty(predicate))
				{
					queryable = ((IQueryable)listView.DataSource);
				}
				else
				{
					queryable = ((IQueryable)listView.DataSource).Where(predicate, new object[0]);
				}
			}
            else
            {
				queryable = (IQueryable)listView.DataSource;
            }
        }
			
        /// <summary>
        /// converts a list of filtering expressions into a LINQ predicate 
        /// </summary>
        /// <param name="expressions"></param>
		/// <param name="listview">The list view that contains the bindings</param>
        /// <returns></returns>
		internal string BuildPredicate(List<ListViewFilterExpression> expressions, IListViewModel listview)
		{
			StringBuilder builder = new StringBuilder();
			int count = 0;

			DateTime dt = DateTime.Now;
			DateTime now = DateTime.Now;
			int currentYear = now.Year;
			int currentMonth = now.Month;
			int currentDay = now.Day;
			string dataType = "string";

			foreach (ListViewFilterExpression e in expressions)
			{
				dataType = listview.Bindings.GetDataType(e.Key);
				if (string.IsNullOrEmpty(e.Condition))
					continue;
				bool isNullable = listview.Bindings.NullableFields[e.Key] != null;
				if (count != 0 && count <= expressions.Count - 1)
				{
					builder.Append(e.Logic.ToLower() == "AND".ToLower() ? " AND " : " OR ");
				}
				if (e.Paren == ParenLogic.Start || e.Paren == ParenLogic.Both)
					builder.Append("(");

				string expr = this.CaseSensitive == true ? e.Expr : e.Expr.ToLower();

				// if condition is Equals, DoesNotEqual, Contains, StartsWith, EndsWith, DoesNotContain, escape special characters such as " !
				if (expr.Contains("\""))
				{
					expr = expr.Replace("\"", "");
				}

				if (dataType == "date")
				{
					// convert the string coming from the client to a .NET Date object. the Client sends UTC ms ! 
					// this shouldn't be done for expressions that do not require an entry ! 
					if (e.DateValue != null)
						dt = (DateTime)e.DateValue;
					else if (!string.IsNullOrEmpty(e.Expr))
					{
						try
						{
							dt = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc).AddMilliseconds(double.Parse(e.Expr)).ToUniversalTime();
						}
						catch
						{
							// invalid date entry, don't return any matches because there aren't any. 
							if (isNullable)
							{
								builder.Append(e.Key + ".Value == DateTime.MaxValue").ToString();
								if (e.Paren != ParenLogic.None)
								{
									if (e.Paren == ParenLogic.End || e.Paren == ParenLogic.Both)
										builder.Append(")");
									else if (e.Paren == ParenLogic.DoubleEnd)
										builder.Append("))");
								}
								continue;
							}
							else
							{
								builder.Append(e.Key + " == DateTime.MaxValue").ToString();
								if (e.Condition.ToLower() == "StartsWith".ToLower() || e.Condition.ToLower() == "Contains".ToLower()
									|| e.Condition.ToLower() == "EndsWith".ToLower() || e.Condition.ToLower() == "DoesNotContain".ToLower())
									builder.Append(e.Logic.ToLower() == "AND".ToLower() ? " AND " : " OR ");
								else
								{
									if (e.Paren != ParenLogic.None)
									{
										if (e.Paren == ParenLogic.End || e.Paren == ParenLogic.Both)
											builder.Append(")");
										else if (e.Paren == ParenLogic.DoubleEnd)
											builder.Append("))");
									}
									continue;
								}
							}
						}
					}
				}

				if (e.Condition.ToLower() == "StartsWith".ToLower())
				{
					if (dataType != "string")
						builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".toString().toLower()" : "") + ".StartsWith(\"" + expr + "\")");
					else
						builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".toLower()" : "") + ".StartsWith(\"" + expr + "\")");
				}
				else if (e.Condition.ToLower() == "Contains".ToLower())
				{
					if (dataType != "string")
						builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".toString().toLower()" : "") + ".Contains(\"" + expr + "\")");
					else
						builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".toLower()" : "") + ".Contains(\"" + expr + "\")");
				}
				else if (e.Condition.ToLower() == "EndsWith".ToLower())
				{
					if (dataType != "string")
						builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".toString().toLower()" : "") + ".EndsWith(\"" + expr + "\")");
					else
						builder.Append(e.Key + " != null AND " + e.Key + (this.CaseSensitive != true ? ".toLower()" : "") + ".EndsWith(\"" + expr + "\")");
				}
				else if (e.Condition.ToLower() == "Equals".ToLower())
				{
					// A.T. 4 Oct 2011 - fix for bug #90230 - make sure bool is considered as well
					/* DAY 10/10/12 124146- When having in the ListView remote filtering and 2 searchBarFields, the default "All Fields" searchBarField and one of the 2 set searchBarFields are not working correctly */
					if (dataType == "numeric" || dataType == "number")
					{
						double num = double.NaN;
						if (double.TryParse(expr, out num))
						{
							builder.Append(e.Key + " == " + expr);
						}
						else
						{
							builder.Append(e.Key + ".toString() == \"" + expr + "\"");
						}
					}
					else if (dataType == "bool")
					{
						bool boolVal = false;
						if (bool.TryParse(expr, out boolVal))
						{
							builder.Append(e.Key + " == " + boolVal.ToString().ToLower());
						}
						else
						{
							builder.Append(e.Key + ".toString() == \"" + expr + "\"");
						}
					}
					else
					{
						if (dataType == "date")
							builder.Append(e.Key + " != null AND " + e.Key + ((this.CaseSensitive != true) ? ".toString().toLower()" : "") + " == \"" + expr + "\"");
						else
							builder.Append(e.Key + " != null AND " + e.Key + ((this.CaseSensitive != true) ? ".toLower()" : "") + " == \"" + expr + "\"");
					}
				}
				else if (e.Condition.ToLower() == "DoesNotEqual".ToLower())
				{
					// A.T. 4 Oct 2011 - fix for bug #90230 - make sure bool is considered as well
					if (dataType == "numeric" || dataType == "number" || dataType == "bool")
					{
						builder.Append("(" + e.Key + " == null OR " + e.Key + " != " + expr + ")");
					}
					else
					{
						builder.Append("(" + e.Key + " == null OR " + e.Key + " == \"\" OR " + e.Key + ((this.CaseSensitive != true) ? ".toLower()" : "") + " != \"" + expr + "\")");
					}
				}
				else if (e.Condition.ToLower() == "DoesNotContain".ToLower())
				{
					builder.Append("(" + e.Key + " == null OR " + e.Key + " == \"\" OR ! " + e.Key + (this.CaseSensitive != true ? ".toLower()" : "") + ".Contains(\"" + expr + "\"))");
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
					if (dataType == "number" || dataType == "date" || dataType == "bool")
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
					if (dataType == "number" || dataType == "date" || dataType == "bool")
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
				else if (e.Condition.ToLower() == "On".ToLower() && dataType == "date")
				{
					if (isNullable)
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
				else if (e.Condition.ToLower() == "NotOn".ToLower() && dataType == "date")
				{
					if (isNullable)
					{
						builder.Append("(" + e.Key + " == null OR " + "!(" + e.Key + ".Value.Day == " + dt.Day + " AND " + e.Key +
							".Value.Year == " + dt.Year + " AND " + e.Key + ".Value.Month == " + dt.Month + "))");
					}
					else
					{
						builder.Append("(" + e.Key + " == null OR " + "!(" + e.Key + ".Day == " + dt.Day + " AND " + e.Key +
						 ".Year == " + dt.Year + " AND " + e.Key + ".Month == " + dt.Month + "))");
					}
				}
				else if (e.Condition.ToLower() == "After".ToLower() && dataType == "date")
				{
					// 1. compare years. 
					// 2. compare months, same years
					// 3. compare date, same month and year
					if (isNullable)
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
				else if (e.Condition.ToLower() == "Before".ToLower() && dataType == "date")
				{
					if (isNullable)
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
				else if (e.Condition.ToLower() == "Today".ToLower() && dataType == "date")
				{
					if (isNullable)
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
				else if (e.Condition.ToLower() == "Yesterday".ToLower() && dataType == "date")
				{
					if (isNullable)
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
				else if (e.Condition.ToLower() == "ThisMonth".ToLower() && dataType == "date")
				{
					if (isNullable)
					{
						builder.Append("(" + e.Key + ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + currentMonth + ")");
					}
					else
					{
						builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + currentMonth + ")");
					}
				}
				else if (e.Condition.ToLower() == "LastMonth".ToLower() && dataType == "date")
				{
					if (currentMonth == 1)
					{
						if (isNullable)
						{
							builder.Append("(" + e.Key + ".Value.Year == " + (currentYear - 1) + " AND " + e.Key + ".Value.Month ==  12)");
						}
						else
						{
							builder.Append("(" + e.Key + ".Year == " + (currentYear - 1) + " AND " + e.Key + ".Month == 12)");
						}
					}
					else
					{
						if (isNullable)
						{
							builder.Append("(" + e.Key + ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + (currentMonth - 1) + ")");
						}
						else
						{
							builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + (currentMonth - 1) + ")");
						}
					}
				}
				else if (e.Condition.ToLower() == "NextMonth".ToLower() && dataType == "date")
				{
					if (currentMonth == 12)
					{
						if (isNullable)
						{
							builder.Append("(" + e.Key + ".Value.Year == " + (currentYear + 1) + " AND " + e.Key + ".Value.Month == 1)");
						}
						else
						{
							builder.Append("(" + e.Key + ".Year == " + (currentYear + 1) + " AND " + e.Key + ".Month == 1)");
						}
					}
					else
					{
						if (isNullable)
						{
							builder.Append("(" + e.Key + ".Value.Year == " + currentYear + " AND " + e.Key + ".Value.Month == " + (currentMonth + 1) + ")");
						}
						else
						{
							builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + (currentMonth + 1) + ")");
						}
					}
				}
				else if (e.Condition.ToLower() == "ThisYear".ToLower() && dataType == "date")
				{
					if (isNullable)
					{
						builder.Append(e.Key + ".Value.Year == " + currentYear);
					}
					else
					{
						builder.Append(e.Key + ".Year == " + currentYear);
					}
				}
				else if (e.Condition.ToLower() == "LastYear".ToLower() && dataType == "date")
				{
					if (isNullable)
					{
						builder.Append(e.Key + ".Value.Year == " + (currentYear - 1));
					}
					else
					{
						builder.Append(e.Key + ".Year == " + (currentYear - 1));
					}
				}
				else if (e.Condition.ToLower() == "NextYear".ToLower() && dataType == "date")
				{
					if (isNullable)
					{
						builder.Append(e.Key + ".Value.Year == " + (currentYear + 1));
					}
					else
					{
						builder.Append(e.Key + ".Year == " + (currentYear + 1));
					}
				}
				else if (dataType == "date")
				{
					throw new Exception(SR.GetString("DateColumn_ButDateFilterConditionInvalid"));
				}
				count++;
				if (e.Paren != ParenLogic.None)
				{
					if (e.Paren == ParenLogic.End || e.Paren == ParenLogic.Both)
						builder.Append(")");
					else if (e.Paren == ParenLogic.DoubleEnd)
						builder.Append("))");
				}
			}
			return builder.ToString();
		}

		private void BuildInitialExpressions(IListViewModel listView, List<ListViewFilterExpression> expressions)
		{
			List<ListViewFilteredField> filteredFields = new List<ListViewFilteredField>();
			bool hasSortedFields = false;
			foreach (ListViewFeature feature in listView.Features)
			{
				if (feature is ListViewSorting)
				{
					List<SortExpression> sortedFields = new List<SortExpression>();
					((ListViewSorting)feature).BuildInitialExpressions(sortedFields);
					if (sortedFields.Count > 0)
						hasSortedFields = true;
					break;
				}
			}
			if (!string.IsNullOrEmpty(listView.Bindings.IsDividerKey) && hasSortedFields)
			{
				ListViewFilterExpression filterOutDividers = new ListViewFilterExpression();
				filterOutDividers.Logic = "and";
				filterOutDividers.Key = listView.Bindings.IsDividerKey;
				filterOutDividers.Condition = "False";
				filterOutDividers.Expr = "false";
				filterOutDividers.Paren = ParenLogic.Start;
				expressions.Add(filterOutDividers);
			}
			foreach (ListViewFilteredField ff in this.FilteredFields)
			{
				ListViewFilterExpression e = new ListViewFilterExpression();
				e.Key = ff.FieldName;
				e.Condition = ff.Condition;
				/* DAY 10/09/12 124070- No results are rendered when setting ListView filtering to remote and the filteredField is a date */
				ff.FixSearchValue();
				if (ff.SearchValue != null)
				{
					if (ff.SearchValue is DateTime)
					{
						e.DateValue = (DateTime)ff.SearchValue;
						e.Expr = "";
					}
					else
						e.Expr = ff.SearchValue.ToString();
				}
				else
					e.Expr = "";
				e.Logic = string.IsNullOrEmpty(ff.Logic) ? "and" : ff.Logic;
				expressions.Add(e);
			}
			if (this.FilterState != null && this.FilterState.ToLower() != "default")
			{
				int index = -1;
				if (int.TryParse(this.FilterState, out index))
				{
					if (index < this.Presets.Count)
					{
						filteredFields = this.Presets[index].FilteredFields;
						foreach (ListViewFilteredField ff in filteredFields)
						{
							ListViewFilterExpression e = new ListViewFilterExpression();
							e.Key = ff.FieldName;
							e.Condition = ff.Condition;
							/* DAY 10/09/12 124070- No results are rendered when setting ListView filtering to remote and the filteredField is a date */
							ff.FixSearchValue();
							if (ff.SearchValue != null)
							{
								if (ff.SearchValue is DateTime)
								{
									e.DateValue = (DateTime)ff.SearchValue;
									e.Expr = "";
								}
								else
									e.Expr = ff.SearchValue.ToString();
							}
							else
								e.Expr = "";
							e.Logic = string.IsNullOrEmpty(ff.Logic) ? "and" : ff.Logic;
							expressions.Add(e);
						}
					}
				}
			}
			if (!string.IsNullOrEmpty(listView.Bindings.IsDividerKey) && !hasSortedFields && expressions.Count > 0)
			{
				ListViewFilterExpression keepDividers = new ListViewFilterExpression();
				keepDividers.Logic = "or";
				keepDividers.Key = listView.Bindings.IsDividerKey;
				keepDividers.Condition = "True";
				keepDividers.Expr = "true";
				keepDividers.Paren = ParenLogic.Start;
				expressions.Insert(0, keepDividers);
				expressions[1].Logic = "or";
			}
			if (!string.IsNullOrEmpty(listView.Bindings.IsDividerKey) && expressions.Count > 0)
			{
				if (expressions.Last().Paren == ParenLogic.Start)
					expressions.Last().Paren = ParenLogic.Both;
				else if (expressions.Last().Paren == ParenLogic.End)
					expressions.Last().Paren = ParenLogic.DoubleEnd;
				else
					expressions.Last().Paren = ParenLogic.End;
			}
			
		}
        #endregion // TransformDataSource

    }
    #endregion //ListViewFiltering
}