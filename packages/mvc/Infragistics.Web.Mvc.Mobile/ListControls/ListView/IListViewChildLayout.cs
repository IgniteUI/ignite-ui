using System;
using System.Collections.Generic;
using System.Web;

namespace Infragistics.Web.Mvc.Mobile
{
    /// <summary>
    /// ListView child layout interface
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public interface IListViewChildLayout<T> : IListView<T> where T : class
    {
        /// <summary>
        /// the key for the child layout
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
		IListViewChildLayout<T> Key(string key);
    }
}