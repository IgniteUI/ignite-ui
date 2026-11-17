using System;
using System.Collections.Generic;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc.Mobile
{
    /// <summary>
    /// ChildLayout wrapper
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ListViewChildLayout<T> : ListView<T>, IListViewChildLayout<T>  where T : class
    {
        /// <summary>
        /// default constructor
        /// </summary>
        public ListViewChildLayout()
            : base()
        {
        }

        /// <summary>
        /// constructor
        /// </summary>
        /// <param name="key"></param>
        public ListViewChildLayout(string key)
            : base()
        {
            this.Model = new ListViewChildLayoutModel();
            ((ListViewChildLayoutModel)this.Model).Key = key;
        }
        


        #region Public properties
		/// <summary>
		/// 
		/// </summary>
		/// <param name="key"></param>
		/// <returns></returns>
		public IListViewChildLayout<T> Key(string key)
		{
			((ListViewChildLayoutModel)this.Model).Key = key;
			return this;
		}
        #endregion

    }
}
