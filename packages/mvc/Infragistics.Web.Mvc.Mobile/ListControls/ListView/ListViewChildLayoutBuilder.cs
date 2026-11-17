using System;
using System.Collections;
using System.Collections.Generic;
using System.Reflection;
using System.Linq.Expressions;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc.Mobile
{
    /// <summary>
    /// 
    /// </summary>
    /// <typeparam name="T"></typeparam>
	public class ListViewChildLayoutBuilder<T> where T : class
    {
		private List<IListViewModel> lists = new List<IListViewModel>();
		private IListViewChildLayoutModel childLayout;
        //private object _ds = null;

       // public ListViewChildLayoutBuilder(object parentDataSource) 
        /// <summary>
        /// default constructor
        /// </summary>
        public ListViewChildLayoutBuilder() 
        {
           // this._ds = parentDataSource;
        }
        #region Lambdas
        /// <summary>
        ///  Lambda expression
        /// </summary>
        /// <param name="propSpec"></param>
        /// <typeparam name="TProperty"></typeparam>
        /// <returns></returns>
        public ListViewChildLayout<TProperty> For<TProperty>(Expression<Func<T, IEnumerable<TProperty>>> propSpec) where TProperty : class
        {
            var e = propSpec.Body as MemberExpression;
            var t = typeof(TProperty);
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(propSpec, new ViewDataDictionary<T>());
            object m = metadata.Model;
            var key = e.Member.Name;
            var childLayoutWrapper = new ListViewChildLayout<TProperty>(key);
            // set the child layout's data source
           // PropertyInfo prop = e.Member as PropertyInfo;
           // childLayoutWrapper.DataSource(prop.GetValue(this._ds, new object[] {}));
			//lists.Add(childLayoutWrapper.Model);
			childLayout = childLayoutWrapper.Model as IListViewChildLayoutModel;
            return childLayoutWrapper;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <typeparam name="TProperty"></typeparam>
        /// <param name="propSpec"></param>
        /// <returns></returns>
        public ListViewChildLayout<TProperty> For<TProperty>(Expression<Func<T, IQueryable<TProperty>>> propSpec) where TProperty : class
        {
            var e = propSpec.Body as MemberExpression;
            var t = typeof(TProperty);
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(propSpec, new ViewDataDictionary<T>());
            object m = metadata.Model;
            var key = e.Member.Name;
            var childLayoutWrapper = new ListViewChildLayout<TProperty>(key);
			//lists.Add(childLayoutWrapper.Model);
			childLayout = childLayoutWrapper.Model as IListViewChildLayoutModel;
            return childLayoutWrapper;
        }
        #endregion // Lambdas

		#region Getter
		/// <summary>
		/// Returns the child layout generated from the lambda
		/// </summary>
		public IListViewChildLayoutModel ChildLayout
		{
			get { return childLayout; }
		}

		#endregion


    }
}
