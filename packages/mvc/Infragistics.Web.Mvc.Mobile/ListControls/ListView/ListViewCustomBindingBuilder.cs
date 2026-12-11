#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;
using System.Web;
using System.Reflection;
using System.Web.Mvc;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewCustomBindingBuilder
    /// <summary>
    /// builder for columns - implements Fluent pattern and incorporates typed column lookup through lambda expressions
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ListViewCustomBindingBuilder<T> : ICollection<ListViewCustomBinding> where T : class
    {
        #region Members
        private List<ListViewCustomBinding> bindings = new List<ListViewCustomBinding>();
        #endregion

        #region Lambdas
        /// <summary>
        ///  Lambda expression
        /// </summary>
        /// <param name="propSpec"></param>
        /// <typeparam name="TProperty"></typeparam>
        /// <returns></returns>
        public ListViewCustomBindingWrapper<T> For<TProperty>(Expression<Func<T, TProperty>> propSpec)
        {
            var e = propSpec.Body as MemberExpression;

            var t = typeof(TProperty);
            var key = e.Member.Name;

            var columnWrapper = new ListViewCustomBindingWrapper<T>(key, t);

            bindings.Add(columnWrapper.CustomBinding);
            return columnWrapper;
        }
        #endregion // Lambdas

        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ListViewCustomBinding> GetEnumerator()
        {
            return bindings.GetEnumerator();
        }
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return bindings.GetEnumerator();
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="c"></param>
        void ICollection<ListViewCustomBinding>.Add(ListViewCustomBinding c)
        {
            bindings.Add(c);
        }
        /// <summary>
        /// 
        /// </summary>
        void ICollection<ListViewCustomBinding>.Clear()
        {
            bindings.Clear();
        }
        /// <summary>
        /// 
        /// </summary>
        public List<ListViewCustomBinding> CustomBindings
        {
            get 
            { 
                return this.bindings; 
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="column"></param>
        /// <returns></returns>
        bool ICollection<ListViewCustomBinding>.Remove(ListViewCustomBinding column)
        {
            return bindings.Remove(column);
        }
        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ListViewCustomBinding>.IsReadOnly
        {
            get { 
                
                return false; 
            
            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<ListViewCustomBinding>.Count
        {
            get 
            { 
                return bindings.Count; 
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="column"></param>
        /// <returns></returns>
        bool ICollection<ListViewCustomBinding>.Contains(ListViewCustomBinding column)
        {
            return bindings.Contains(column);
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ListViewCustomBinding>.CopyTo(ListViewCustomBinding[] array, int arrayIndex)
        {
            bindings.CopyTo(array, arrayIndex);
        }
        #endregion // Overrides
    }
    #endregion // ListViewCustomBindingBuilder
}