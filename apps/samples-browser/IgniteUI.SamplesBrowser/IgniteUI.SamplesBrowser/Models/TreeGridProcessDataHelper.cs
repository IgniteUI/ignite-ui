using Infragistics.Web.Mvc;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models
{
	public class TreeGridProcessDataHelper
	{
		int __currIndex = 0;

		internal IQueryable TransformFilterData(System.Collections.Specialized.NameValueCollection queryString, TreeGridModel grid)
		{
			IQueryable originalDs = (IQueryable)grid.DataSource;
			IQueryable queryable = originalDs;
			IQueryable flatData = originalDs;
			string childDataKey = grid.ChildDataKey;


			TreeGridFiltering filtering = (TreeGridFiltering)grid.Features.Find(x => x.Name == "Filtering");

			int? startLevel = filtering.FromLevel;
			int? endLevel = filtering.ToLevel;

			List<FilterExpression> expressions = new List<FilterExpression>();
			// check the query string for sorting expressions
			foreach (string key in queryString.Keys)
			{
				if (!string.IsNullOrEmpty(key) && key.StartsWith(filtering.FilterExprUrlKey + "("))
				{
					string columnKey = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
					string logic = "AND";

					if (queryString[filtering.FilterLogicUrlKey] != null && (queryString[filtering.FilterLogicUrlKey].ToLower() == "and" || queryString[filtering.FilterLogicUrlKey].ToLower() == "or"))
					{
						logic = queryString[filtering.FilterLogicUrlKey];
					}

					GridColumn col = null;

					foreach (GridColumn c in grid.GetDataColumns())
					{
						if (c.Key == columnKey)
						{
							col = c;
							break;
						}
					}
					if (col == null)
					{
						return null;
					}
					if (col.IsUnbound)
					{
						continue;
					}
					Regex filtersRegex = new Regex(@"[a-z]+\(.*?\)", RegexOptions.IgnoreCase);
					MatchCollection m = filtersRegex.Matches(queryString[key]);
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
						FilterExpression e = new FilterExpression();
						e.Logic = logic;
						e.Key = columnKey;
						e.Column = col;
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
							e.Expr = ReplaceFirst(tmp, "(", "");
							e.Expr = ReplaceLast(e.Expr, ")", "");
						}
						expressions.Add(e);
					}
				}
			}
			if (expressions.Count == 0)
			{
				if (filtering.Type == OpType.Remote)
				{
					BuildInitialFilteringExpressions(expressions, grid, filtering);
				}
			}
			if (expressions.Count > 0)
			{
				string predicate = BuildPredicate(expressions, filtering);
				if (string.IsNullOrEmpty(predicate))
				{
					queryable = ((IQueryable)grid.DataSource);
				}
				else
				{
					queryable = FilterDataRecusrsively(BuildPredicate(expressions, filtering), ((IQueryable)grid.DataSource), 0, filtering).AsQueryable();
				}
			}
			else
			{
				queryable = (IQueryable)grid.DataSource;
			}

			return queryable;
		}

		internal IQueryable TransformSortData(System.Collections.Specialized.NameValueCollection queryString, TreeGridModel grid)
		{
			IQueryable queryable = (IQueryable)grid.DataSource;
			TreeGridSorting sorting = (TreeGridSorting)grid.Features.Find(x => x.Name == "Sorting");

			List<SortExpression> expressions = new List<SortExpression>();
			List<SortExpression> initialExpressions = new List<SortExpression>();
			string layout = queryString["layout"];
			if ((layout != null && !(grid is IGridColumnLayoutModel) && queryString["path"] == null) || (layout == null && grid is IGridColumnLayoutModel)
				|| (layout != null && grid is IGridColumnLayoutModel && layout != ((IGridColumnLayoutModel)grid).Key))
			{
				queryable = (IQueryable)grid.DataSource;
				return queryable;
			}
			SortingExtensions.BuildExpressions(expressions, queryString, sorting.SortUrlKey);
			if (layout == null && sorting.Type == OpType.Remote)
			{
				BuildInitialSortExpressions(initialExpressions, sorting);
			}
			if (expressions.Count > 0)
			{
				queryable = SortDataRecusrsively(expressions, (IQueryable)grid.DataSource, 0, sorting).AsQueryable();
			}
			else if (initialExpressions.Count > 0)
			{
				queryable = SortDataRecusrsively(initialExpressions, queryable, 0, sorting).AsQueryable();
			}
			else
			{
				queryable = (IQueryable)grid.DataSource;
			}

			return queryable;
		}

		internal IQueryable TransformPagingData(System.Collections.Specialized.NameValueCollection queryString, TreeGridModel grid, IQueryable dataSource)
		{
			TreeGridPaging paging = (TreeGridPaging)grid.Features.Find(x => x.Name == "Paging");

			IQueryable queryable = dataSource;
			int pageIndex = 0;
			int pageSize = (paging.PageSize == null) ? GridPaging.DEFAULT_PAGE_SIZE : (int)paging.PageSize;


			string layout = queryString["layout"];
			bool isRemotelyCall = false;
			if (queryString["page"] != null && queryString["pageSize"] != null)
			{
				isRemotelyCall = true;
				pageIndex = int.Parse(queryString["page"]);
				pageSize = int.Parse(queryString["pageSize"]);
			}

			if (paging.Type == OpType.Local || (paging.Type == null && !isRemotelyCall && string.IsNullOrEmpty(grid.DataSourceUrl)))
			{
				queryable = ((IQueryable)grid.DataSource);
				return queryable;
			}

			if (paging.Mode == TreeGridPagingMode.RootLevelOnly)
			{
				//paging.TotalRecordsCount = dataSource.Count();
				queryable = dataSource.Skip((pageIndex * pageSize)).Take(pageSize);
			}
			else
			{
				int startIndex = pageIndex * pageSize;
				int endIndex = startIndex + pageSize;
				//paging.TotalRecordsCount = GetTotalRecordsCountRecusrsively(dataSource, 0);
				queryable = GetPagingDataRecursively(dataSource, 0, startIndex, endIndex);
			}
			return queryable;
		}

		#region helper methods

		#region filtering helpers
		private IEnumerable<EmployeeData> FilterDataRecusrsively(string whereClause, IQueryable dataSource, int level, TreeGridFiltering filter)
		{
			int count = 0;
			bool matchFiltering;
			List<EmployeeData> filteredData = new List<EmployeeData>();


			foreach (EmployeeData item in dataSource)
			{

				IEnumerable<EmployeeData> childData = item.Employees;
				matchFiltering = ((new List<EmployeeData>() { item }).AsQueryable().Where(whereClause).Count() == 1);
				if (matchFiltering)
				{
					count++;
					if (filter.DisplayMode == TreeGridFilteringDisplayMode.ShowWithAncestors)
					{
						//if DisplayMode is showWithAncestors the collection should be emptied
						item.Employees = new List<EmployeeData>();
					}

					item.matchFiltering = true;
					filteredData.Add(item);
					continue;
				}
				if (childData != null && childData.Count() > 0)
				{
					childData = FilterDataRecusrsively(whereClause, childData.AsQueryable(), level + 1, filter);

					if (childData.Count() > 0)
					{
						count++;
						// clone item
						EmployeeData clonedItem = new EmployeeData();
						clonedItem.Email = item.Email;
						clonedItem.FirstName = item.FirstName;
						clonedItem.ID = item.ID;
						clonedItem.LastName = item.LastName;
						clonedItem.ParentID = item.ParentID;
						clonedItem.HireDate = item.HireDate;
						clonedItem.Title = item.Title;
						clonedItem.Employees = childData;

						filteredData.Add(clonedItem);
					}

				}

			}
			return (IEnumerable<EmployeeData>)filteredData;
		}

		internal string BuildPredicate(List<FilterExpression> expressions, TreeGridFiltering filtering)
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
				if (count != 0 && count <= expressions.Count - 1)
				{
					builder.Append(e.Logic.ToLower() == "AND".ToLower() ? " AND " : " OR ");
				}

				string expr = filtering.CaseSensitive == true ? e.Expr : e.Expr.ToLower();

				// if condition is Equals, DoesNotEqual, Contains, StartsWith, EndsWith, DoesNotContain, escape special characters such as " !
				if (expr.Contains("\""))
				{
					expr = expr.Replace("\"", "\"\"");
				}
				if (e.Column.DataType == "date")
				{
					if (expr == "null")
					{
						return builder.Append(e.Key + " == null").ToString();
					}
					if (!string.IsNullOrEmpty(e.Expr))
					{
						try
						{
							dt = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc).AddMilliseconds(double.Parse(e.Expr)).ToUniversalTime();
						}
						catch
						{
							return builder.Append(e.Key + " == DateTime.MaxValue").ToString();
						}
					}
				}

				if (e.Condition.ToLower() == "StartsWith".ToLower())
				{
					builder.Append(e.Key + " != null AND " + e.Key + (filtering.CaseSensitive != true ? ".toLower()" : "") + ".StartsWith(\"" + expr + "\")");
				}
				else if (e.Condition.ToLower() == "Contains".ToLower())
				{
					builder.Append(e.Key + " != null AND " + e.Key + (filtering.CaseSensitive != true ? ".toLower()" : "") + ".Contains(\"" + expr + "\")");
				}
				else if (e.Condition.ToLower() == "EndsWith".ToLower())
				{
					builder.Append(e.Key + " != null AND " + e.Key + (filtering.CaseSensitive != true ? ".toLower()" : "") + ".EndsWith(\"" + expr + "\")");
				}
				else if (e.Condition.ToLower() == "Equals".ToLower())
				{
					if (e.Column.DataType == "numeric" || e.Column.DataType == "number" || e.Column.DataType == "bool")
					{
						builder.Append(e.Key + " == " + expr);
					}
					else
					{
						builder.Append(e.Key + " != null AND " + e.Key + ((filtering.CaseSensitive != true) ? ".toLower()" : "") + " == \"" + expr + "\"");
					}
				}
				else if (e.Condition.ToLower() == "DoesNotEqual".ToLower())
				{
					if (e.Column.DataType == "numeric" || e.Column.DataType == "number" || e.Column.DataType == "bool")
					{
						builder.Append("(" + e.Key + " == null OR " + e.Key + " != " + expr + ")");
					}
					else
					{
						builder.Append("(" + e.Key + " == null OR " + e.Key + " == \"\" OR " + e.Key + ((filtering.CaseSensitive != true) ? ".toLower()" : "") + " != \"" + expr + "\")");
					}
				}
				else if (e.Condition.ToLower() == "DoesNotContain".ToLower())
				{
					builder.Append("(" + e.Key + " == null OR " + e.Key + " == \"\" OR ! " + e.Key + (filtering.CaseSensitive != true ? ".toLower()" : "") + ".Contains(\"" + expr + "\"))");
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
					builder.Append("(" + e.Key + " != null AND " + e.Key + ".Day == " + dt.Day + " AND " + e.Key +
					 ".Year == " + dt.Year + " AND " + e.Key + ".Month == " + dt.Month + ")");
				}
				else if (e.Condition.ToLower() == "NotOn".ToLower() && e.Column.DataType == "date")
				{
					builder.Append("(" + e.Key + " == null OR " + "!(" + e.Key + ".Day == " + dt.Day + " AND " + e.Key +
					 ".Year == " + dt.Year + " AND " + e.Key + ".Month == " + dt.Month + "))");
				}
				else if (e.Condition.ToLower() == "After".ToLower() && e.Column.DataType == "date")
				{
					// 1. compare years. 
					// 2. compare months, same years
					// 3. compare date, same month and year					
					builder.Append("(" + e.Key + ".Year > " + dt.Year + " OR (" +
						e.Key + ".Month > " + dt.Month + " AND " + e.Key + ".Year == " + dt.Year + ") OR (" +
						e.Key + ".Day > " + dt.Day + " AND " + e.Key + ".Year == " + dt.Year + " AND " +
						e.Key + ".Month == " + dt.Month + "))");
				}
				else if (e.Condition.ToLower() == "Before".ToLower() && e.Column.DataType == "date")
				{
					builder.Append("(" + e.Key + ".Year < " + dt.Year + " OR (" +
						e.Key + ".Month < " + dt.Month + " AND " + e.Key + ".Year == " + dt.Year + ") OR (" +
						e.Key + ".Day < " + dt.Day + " AND " + e.Key + ".Year == " + dt.Year + " AND " +
						e.Key + ".Month == " + dt.Month + "))");
				}
				else if (e.Condition.ToLower() == "Today".ToLower() && e.Column.DataType == "date")
				{
					builder.Append("(" + e.Key + ".Day == " + currentDay + " AND " + e.Key +
					 ".Year == " + currentYear + " AND " + e.Key + ".Month == " + currentMonth + ")");
				}
				else if (e.Condition.ToLower() == "Yesterday".ToLower() && e.Column.DataType == "date")
				{
					DateTime yesterday = now.AddDays(-1);
					builder.Append("(" + e.Key + ".Day == " + yesterday.Day + " AND " + e.Key +
					 ".Year == " + yesterday.Year + " AND " + e.Key + ".Month == " + yesterday.Month + ")");
				}
				else if (e.Condition.ToLower() == "ThisMonth".ToLower() && e.Column.DataType == "date")
				{


				}
				else if (e.Condition.ToLower() == "LastMonth".ToLower() && e.Column.DataType == "date")
				{
					if (currentMonth == 1)
					{
						builder.Append("(" + e.Key + ".Year == " + (currentYear - 1) + " AND " + e.Key + ".Month == 12)");
					}
					else
					{
						builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + (currentMonth - 1) + ")");
					}
				}
				else if (e.Condition.ToLower() == "NextMonth".ToLower() && e.Column.DataType == "date")
				{
					if (currentMonth == 12)
					{
						builder.Append("(" + e.Key + ".Year == " + (currentYear + 1) + " AND " + e.Key + ".Month == 1)");
					}
					else
					{
						builder.Append("(" + e.Key + ".Year == " + currentYear + " AND " + e.Key + ".Month == " + (currentMonth + 1) + ")");
					}
				}
				else if (e.Condition.ToLower() == "ThisYear".ToLower() && e.Column.DataType == "date")
				{
					builder.Append(e.Key + ".Year == " + currentYear);
				}
				else if (e.Condition.ToLower() == "LastYear".ToLower() && e.Column.DataType == "date")
				{
					builder.Append(e.Key + ".Year == " + (currentYear - 1));
				}
				else if (e.Condition.ToLower() == "NextYear".ToLower() && e.Column.DataType == "date")
				{
					builder.Append(e.Key + ".Year == " + (currentYear + 1));
				}
				else if (e.Column.DataType == "date")
				{
					return "";
				}
				count++;
			}
			return builder.ToString();
		}

		private void BuildInitialFilteringExpressions(List<FilterExpression> expressions, IGridModel grid, TreeGridFiltering filtering)
		{
			string columnKey;
			List<GridColumn> gridDataColumns = grid.GetDataColumns();

			foreach (ColumnFilteringSetting cs in (filtering.ColumnSettings as List<ColumnFilteringSetting>))
			{
				if (cs.DefaultExpressions != null)
				{
					columnKey = cs.ColumnKey;
					if (string.IsNullOrEmpty(columnKey))
					{
						continue;
					}
					GridColumn col = null;
					foreach (GridColumn c in gridDataColumns)
					{
						if (c.Key == columnKey)
						{
							col = c;
							break;
						}
					}
					if (col == null)
					{
						return;
					}
					if (col.IsUnbound)
					{
						continue;
					}
					foreach (var defaultExpression in cs.DefaultExpressions)
					{
						FilterExpression e = new FilterExpression();
						e.Key = columnKey;
						e.Logic = defaultExpression.Logic;
						if (!string.IsNullOrEmpty(e.Logic))
						{
							e.Logic = "AND";
						}
						e.Column = col;
						e.Expr = defaultExpression.Expression;
						e.Condition = defaultExpression.Condition;
						expressions.Add(e);
					}
				}
			}
		}
		public string ReplaceFirst(string source, string find, string replace)
		{
			int pos = source.IndexOf(find);
			string result = source.Remove(pos, find.Length).Insert(pos, replace);
			return result;
		}
		public string ReplaceLast(string source, string find, string replace)
		{
			int pos = source.LastIndexOf(find);
			string result = source.Remove(pos, find.Length).Insert(pos, replace);
			return result;
		}
		#endregion //filtering helpers

		#region sorting helpers
		private void BuildInitialSortExpressions(List<SortExpression> expressions, TreeGridSorting sorting)
		{
			foreach (ColumnSortingSetting cs in (sorting.ColumnSettings as List<ColumnSortingSetting>))
			{
				if (cs.CurrentSortDirection != null)
				{
					SortExpression e = new SortExpression();
					e.Key = cs.ColumnKey;
					e.Logic = "AND";
					e.Mode = cs.CurrentSortDirection.StartsWith("asc") ? SortMode.Ascending : SortMode.Descending;
					expressions.Add(e);
				}
			}
		}

		private IQueryable<EmployeeData> SortDataRecusrsively(List<SortExpression> expressions, IQueryable dataSource, int level, TreeGridSorting sorting)
		{
			List<EmployeeData> sortedData = new List<EmployeeData>();

			foreach (EmployeeData item in dataSource)
			{
				IEnumerable<EmployeeData> childData = item.Employees;

				if (childData != null && childData.Count() > 0)
				{
					childData = SortDataRecusrsively(expressions, childData.AsQueryable(), level + 1, sorting);
					item.Employees = childData;
				}

			}
			dataSource = dataSource.OrderBy(expressions);
			return (IQueryable<EmployeeData>)dataSource;
		}
		#endregion //sorting helpers

		#region Paging helpers
		private IQueryable<EmployeeData> GetPagingDataRecursively(IQueryable dataSource, int level, int startIndex, int endIndex)
		{
			List<EmployeeData> pagedData = new List<EmployeeData>();

			int layoutCount = dataSource.Count();

			foreach (EmployeeData item in dataSource)
			{
				IEnumerable<EmployeeData> childData = item.Employees;
				EmployeeData empl = null;
				if (__currIndex >= startIndex && __currIndex <= endIndex)
				{
					empl = CloneEmployee(item);
					pagedData.Add(empl);
				}
				__currIndex++;
				if (childData != null && childData.Count() > 0)
				{
					childData = GetPagingDataRecursively(childData.AsQueryable(), level + 1, startIndex, endIndex);
					if (childData.Count() > 0)
					{
						if (empl != null)
						{
							empl.Employees = childData;
						}
						else
						{
							pagedData.AddRange(childData);
						}
					}
				}
			}


			return pagedData.AsQueryable();
		}

		private int GetTotalRecordsCountRecusrsively(IQueryable dataSource, int level)
		{
			int totalCount = 0;
			foreach (EmployeeData item in dataSource)
			{
				IEnumerable<EmployeeData> childData = item.Employees;

				if (childData != null && childData.Count() > 0)
				{
					totalCount += GetTotalRecordsCountRecusrsively(childData.AsQueryable(), level + 1);
				}

			}
			totalCount += dataSource.Count();
			return totalCount;

		}
		#endregion //Paging Helpers

		private EmployeeData CloneEmployee(EmployeeData employee, IEnumerable<EmployeeData> childData = null)
		{
			// clone item
			EmployeeData clonedItem = new EmployeeData();
			clonedItem.Email = employee.Email;
			clonedItem.FirstName = employee.FirstName;
			clonedItem.ID = employee.ID;
			clonedItem.LastName = employee.LastName;
			clonedItem.ParentID = employee.ParentID;
			clonedItem.HireDate = employee.HireDate;
			clonedItem.Title = employee.Title;
			clonedItem.Employees = childData;
			return clonedItem;
		}
		#endregion //helper methods

	}
}


