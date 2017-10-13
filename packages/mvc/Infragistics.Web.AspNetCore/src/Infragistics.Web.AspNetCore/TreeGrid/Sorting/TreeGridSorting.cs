#region usings
using System;
using System.Linq;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Text.RegularExpressions;
using System.Text;

using System.Globalization;
using System.IO;
using Microsoft.CSharp;
using System.CodeDom;
using System.Collections;
using System.Reflection;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Razor.TagHelpers;
#endregion usings

namespace Infragistics.Web.Mvc
{
    #region TreeGridSorting
    /// <summary>
    /// Describes the tree grid sorting feature 
    /// </summary>
    public class TreeGridSorting : GridSorting
    {
        #region Constants
        /// <summary>
        /// default property name in GET request used to populate FromLevel property
        /// </summary>
        public const string FROM_LEVEL = "sorting.fromLevel";
        /// <summary>
        /// default property name in GET request used to populate ToLevel property
        /// </summary>
        public const string TO_LEVEL = "sorting.toLevel";
        #endregion//Constants

        #region Constructor
        /// <summary>
        /// creates a new tree grid sorting setting with default values
        /// </summary>
        public TreeGridSorting()
        {
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// specifies from which data bound level to be applied sorting - 0 is the first level
        /// </summary>
        public int? FromLevel
        {
            get { return GetInt("fromLevel"); }
            set { SetInt("fromLevel", value); }
        }
        /// <summary>
        /// specifies to which data bound level to be applied sorting - if -1 filtering should be applied to the last data bound level
        /// </summary>
        public int? ToLevel
        {
            get { return GetInt("toLevel"); }
            set { SetInt("toLevel", value); }
        }
        #endregion //Public Properties

        #region TransformDataSource
        /// <summary>
        /// apply a LINQ OrderBy clause
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(IQueryCollection queryString,
                                                IGridModel grid,
                                                out IQueryable queryable)
        {
            List<SortExpression> expressions = new List<SortExpression>();
            List<SortExpression> initialExpressions = new List<SortExpression>();
            List<SortExpression> resultExpressions = null;
            TreeGridModel treeGrid = (TreeGridModel)grid;
            IQueryable ds = ((IQueryable)grid.DataSource);

            if (queryString[FROM_LEVEL].ToString() != null)
            {
                this.FromLevel = Convert.ToInt32(queryString[FROM_LEVEL]);
            }

            if (queryString[TO_LEVEL].ToString() != null)
            {
                this.ToLevel = Convert.ToInt32(queryString[TO_LEVEL]);
            }

            // check the query string for sorting expressions
            SortingExtensions.BuildExpressions(expressions, queryString, this.SortUrlKey);

            if (this.Type == OpType.Remote)
            {
                base.BuildInitialExpressions(initialExpressions);
            }
            queryable = (IQueryable)grid.DataSource;
            if (expressions.Count > 0)
            {
                resultExpressions = expressions;
            }
            else if (initialExpressions.Count > 0)
            {
                resultExpressions = initialExpressions;
            }
            else
            {
                return;
            }
            IList list = this.SortDataSourceRecursively(queryable,
                                                    treeGrid,
                                                    resultExpressions);
            queryable = list.AsQueryable();
        }
        /// <summary>
        /// Sorts the data source recursively.
        /// </summary>
        /// <param name="queryable">The queryable.</param>
        /// <param name="model">The model.</param>
        /// <param name="sortExpressions">The sort expressions.</param>
        /// <param name="dataLevel">The data level.</param>
        /// <returns></returns>
        public IList SortDataSourceRecursively(IQueryable queryable,
                                                TreeGridModel model,
                                                List<SortExpression> sortExpressions,
                                                int dataLevel = 0)
        {
            PropertyInfo propInfo = null;
            string childDataKey = model.ChildDataKey;
            Type t = queryable.ElementType;
            var list = typeof(List<>);
            var listOfType = list.MakeGenericType(t);
            IList resultList = (IList)Activator.CreateInstance(listOfType);
            int? fromLevel = this.FromLevel,
                    toLevel = this.ToLevel;

            PropertyInfo[] properties = null;
            foreach (object record in queryable)
            {
                if (propInfo == null)
                {
                    propInfo = record.GetType().GetProperties()
                                                .Where(prop => prop.Name == childDataKey)
                                                .SingleOrDefault();
                }

                //Get children from the object that corresponds to the ChildDataKey option
                object children = null;
                IList listChildren;
                if (propInfo != null)
                {
                    children = propInfo.GetValue(record, null);
                }

                if (children != null && children is IEnumerable)
                {
                    //sorts child records recursively and return the sorted result
                    listChildren = this.SortDataSourceRecursively(((IEnumerable)children).AsQueryable(),
                                                            model,
                                                            sortExpressions,
                                                            dataLevel + 1);
                    propInfo.SetValue(record, listChildren, null);
                }
                resultList.Add(record);
                if (properties == null)
                {
                    properties = record.GetType().GetProperties();
                }
            }
            IList rList = resultList;
            if (properties != null && properties.Count() > 0 &&
                    (dataLevel >= fromLevel || fromLevel == null) &&
                    (dataLevel <= toLevel || toLevel == null || toLevel == -1))
            {
                // sorts the data layout
                rList = this.SortByExpressions(resultList,
                                                    listOfType,
                                                    sortExpressions,
                                                    properties);
            }
            return rList;
        }
        #endregion //TransformDataSource

        #region Private methods
        /// <summary>
        /// Sorts the list of objects by sorting expressions.
        /// </summary>
        /// <param name="list">The list.</param>
        /// <param name="listOfType">Type of the list of.</param>
        /// <param name="sortExpressions">The sort expressions.</param>
        /// <param name="properties">The properties.</param>
        /// <returns></returns>
        IList SortByExpressions(IList list,
                                    Type listOfType,
                                    List<SortExpression> sortExpressions,
                                    PropertyInfo[] properties)
        {
            IList resultList = (IList)Activator.CreateInstance(listOfType);
            IEnumerable<object> l = list.OfType<object>();
            string orderBy = "OrderBy";
            string orderByDescending = "OrderByDescending";

            foreach (SortExpression expr in sortExpressions)
            {
                PropertyInfo propInfo = properties.Where(prop => prop.Name == expr.Key)
                                                    .SingleOrDefault();
                string methodInfo = expr.Mode == SortMode.Ascending ? orderBy : orderByDescending;
                if (propInfo != null)
                {
                    l = this.SortByExpression(l, propInfo, methodInfo);
                }
                orderBy = "ThenBy";
                orderByDescending = "ThenByDescending";
            }
            foreach (var r in l)
            {
                resultList.Add(r);
            }
            return resultList;
        }
        IOrderedEnumerable<object> SortByExpression(IEnumerable<object> list, PropertyInfo propInfo, string methodName)
        {
            Func<object, object> f = o => propInfo.GetValue(o, null);
            switch (methodName)
            {
                case "OrderBy":
                    return list.OrderBy(f);
                case "OrderByDescending":
                    return list.OrderByDescending(f);
                case "ThenBy":
                    return ((IOrderedEnumerable<object>)list).ThenBy(f);
            }
            return ((IOrderedEnumerable<object>)list).ThenByDescending(f);

        }
        #endregion//Private methods
    }
    #endregion TreeGridSorting
}