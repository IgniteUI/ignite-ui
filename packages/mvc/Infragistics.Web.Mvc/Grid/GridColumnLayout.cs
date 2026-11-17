using System;
using System.Collections.Generic;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// ColumnLayout wrapper
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GridColumnLayout<T> : GridWrapper<T> where T : class
    {
        /// <summary>
        /// default constructor
        /// </summary>
        public GridColumnLayout()
            : base()
        {
           // this.Model = new GridColumnLayoutModel();
        }

        /// <summary>
        /// constructor
        /// </summary>
        /// <param name="key"></param>
        public GridColumnLayout(string key)
            : base()
        {
            this.Model = new GridColumnLayoutModel();
            ((GridColumnLayoutModel)this.Model).Key = key;
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public GridColumnLayout<T> Key(string key)
        {
            ((GridColumnLayoutModel)this.Model).Key = key;
            return this;
        }


        #region Public properties
        /*
        /// <summary>
        /// a reference to the model where all configurations are set as properties
        /// </summary>
        public GridColumnLayoutModel Model { get; set; }
         */
        #endregion

    }
}
