using System;
using System.Collections;
using System.Collections.Generic;
using System.Reflection;
using System.Linq.Expressions;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// 
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GridColumnLayoutBuilder<T> : ICollection<IGridModel> where T : class
    {
        private List<IGridModel> grids = new List<IGridModel>();
        private IHtmlHelper _helper;

        //private object _ds = null;

        // public GridColumnLayoutBuilder(object parentDataSource) 
        /// <summary>
        /// 
        /// </summary>
        public GridColumnLayoutBuilder(IHtmlHelper helper) 
        {
            this._helper = helper;
           // this._ds = parentDataSource;
        }
        #region Lambdas
        /// <summary>
        ///  Lambda expression
        /// </summary>
        /// <param name="propSpec"></param>
        /// <typeparam name="TProperty"></typeparam>
        /// <returns></returns>
        public GridColumnLayout<TProperty> For<TProperty>(Expression<Func<T, IEnumerable<TProperty>>> propSpec) where TProperty : class
        {
            // M.H. 25 Mar 2014 Fix for bug #168027: In Visual Basic .NET GridColumnLayoutBuilder.For is throwing an exception when the column layout property is of Type ICollection
            string key;
            //var e = propSpec.Body as MemberExpression;
            //var t = typeof(TProperty);
            //ModelMetadata metadata = ModelMetadata.FromLambdaExpression(propSpec, new ViewDataDictionary<T>());
            //object m = metadata.Model;
            //var key = e.Member.Name;
            if (propSpec.Body is MemberExpression)
            {
                key = ((MemberExpression)propSpec.Body).Member.Name;
            }
            else
            {
                var op = ((UnaryExpression)propSpec.Body).Operand;
                key = ((MemberExpression)op).Member.Name;
            }
            var columnLayoutWrapper = new GridColumnLayout<TProperty>(this._helper,key);
            // set the child layout's data source
           // PropertyInfo prop = e.Member as PropertyInfo;
           // columnLayoutWrapper.DataSource(prop.GetValue(this._ds, new object[] {}));
            grids.Add(columnLayoutWrapper.Model);
            return columnLayoutWrapper;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <typeparam name="TProperty"></typeparam>
        /// <param name="propSpec"></param>
        /// <returns></returns>
        public GridColumnLayout<TProperty> For<TProperty>(Expression<Func<T, IQueryable<TProperty>>> propSpec) where TProperty : class
        {
            // M.H. 8 Apr 2014 Fix for bug #168027: In Visual Basic .NET GridColumnLayoutBuilder.For is throwing an exception when the column layout property is of Type ICollection
            //var e = propSpec.Body as MemberExpression;
            //var t = typeof(TProperty);
            //ModelMetadata metadata = ModelMetadata.FromLambdaExpression(propSpec, new ViewDataDictionary<T>());
            //object m = metadata.Model;
            //var key = e.Member.Name;
            string key;
            if (propSpec.Body is MemberExpression)
            {
                key = ((MemberExpression)propSpec.Body).Member.Name;
            }
            else
            {
                var op = ((UnaryExpression)propSpec.Body).Operand;
                key = ((MemberExpression)op).Member.Name;
            }

            var columnLayoutWrapper = new GridColumnLayout<TProperty>(_helper,key);
            grids.Add(columnLayoutWrapper.Model);
            return columnLayoutWrapper;
        }
        #endregion // Lambdas

        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<IGridModel> GetEnumerator()
        {
            return grids.GetEnumerator();
        }
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return grids.GetEnumerator();
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="g"></param>
        void ICollection<IGridModel>.Add(IGridModel g)
        {
            grids.Add(g);
        }
        /// <summary>
        /// 
        /// </summary>
        void ICollection<IGridModel>.Clear()
        {
            grids.Clear();
        }
        /// <summary>
        /// 
        /// </summary>
        public List<IGridModel> Grids
        {
            get
            {
                return this.grids;
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="g"></param>
        /// <returns></returns>
        bool ICollection<IGridModel>.Remove(IGridModel g)
        {
            return grids.Remove(g);
        }
        /// <summary>
        /// 
        /// </summary>
        bool ICollection<IGridModel>.IsReadOnly
        {
            get
            {

                return false;

            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<IGridModel>.Count
        {
            get
            {
                return grids.Count;
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="g"></param>
        /// <returns></returns>
        bool ICollection<IGridModel>.Contains(IGridModel g)
        {
            return grids.Contains(g);
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<IGridModel>.CopyTo(IGridModel[] array, int arrayIndex)
        {
            grids.CopyTo(array, arrayIndex);
        }
        #endregion // Overrides

    }
}
