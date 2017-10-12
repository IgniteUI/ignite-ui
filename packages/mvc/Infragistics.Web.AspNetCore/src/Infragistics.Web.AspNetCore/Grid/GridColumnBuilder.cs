#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;

using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region GridColumnBuilder
    /// <summary>
    /// builder for columns - implements Fluent pattern and incorporates Typed column lookup through lambda expressions
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GridColumnBuilder<T> : ICollection<GridColumn> where T : class
    {
        #region Members
        private List<GridColumn> cols = new List<GridColumn>();
        #endregion

        #region Lambdas
        /// <summary>
        /// Mark column as multi column header. It could be set unique key.
        /// If key is not specified then the framework will auto generate column id for the multicolumn header column
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public GridColumnWrapper<T> MultiColumnHeader(string key = null)
        {
            var columnWrapper = new GridColumnWrapper<T>(key);

            cols.Add(columnWrapper.Column);
            return columnWrapper;
        }
		/// <summary>
		/// Mark a column as unbound
		/// </summary>
		/// <param name="key"></param>
		/// <returns></returns>
		public UnboundColumnWrapper<T> Unbound(string key)
		{
			var columnWrapper = new UnboundColumnWrapper<T>(key);
			cols.Add(columnWrapper.Column);
			return columnWrapper;
		}

        /// <summary>
        ///  Lambda expression
        /// </summary>
        /// <param name="propSpec"></param>
        /// <typeparam name="TProperty"></typeparam>
        /// <returns></returns>
        public GridColumnWrapper<T> For<TProperty>(Expression<Func<T, TProperty>> propSpec)
        {
            var e = propSpec.Body as MemberExpression;
            
            var t = typeof(TProperty);
            var key = e.Member.Name;

            var columnWrapper = new GridColumnWrapper<T>(key, t);
            //M.K. Fix for bug 202975: Header text is undefined when it's not set from the Grid MVC Wrapper

            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(propSpec, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;
            if (metadata != null && !string.IsNullOrEmpty(metadata.DisplayName))
            {
                columnWrapper.HeaderText(metadata.DisplayName);
            }
            else
            {
                columnWrapper.HeaderText(key);
            }

            cols.Add(columnWrapper.Column);
            return columnWrapper;
        }
        #endregion // Lambdas

        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<GridColumn> GetEnumerator()
        {
            return cols.GetEnumerator();
        }
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return cols.GetEnumerator();
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="c"></param>
        void ICollection<GridColumn>.Add(GridColumn c)
        {
            cols.Add(c);
        }
        /// <summary>
        /// 
        /// </summary>
        void ICollection<GridColumn>.Clear()
        {
            cols.Clear();
        }
        /// <summary>
        /// 
        /// </summary>
        public List<GridColumn> Columns
        {
            get 
            { 
                return this.cols; 
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="column"></param>
        /// <returns></returns>
        bool ICollection<GridColumn>.Remove(GridColumn column)
        {
            return cols.Remove(column);
        }
        /// <summary>
        /// 
        /// </summary>
        bool ICollection<GridColumn>.IsReadOnly
        {
            get { 
                
                return false; 
            
            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<GridColumn>.Count
        {
            get 
            { 
                return cols.Count; 
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="column"></param>
        /// <returns></returns>
        bool ICollection<GridColumn>.Contains(GridColumn column)
        {
            return cols.Contains(column);
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<GridColumn>.CopyTo(GridColumn[] array, int arrayIndex)
        {
            cols.CopyTo(array, arrayIndex);
        }
        #endregion // Overrides
    }
    #endregion // GridColumnBuilder
}