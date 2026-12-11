using System;
using System.Collections.Generic;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;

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
        public GridColumnLayout(IHtmlHelper helper)
            : base(helper)
        {
           // this.Model = new GridColumnLayoutModel();
        }

        /// <summary>
        /// constructor
        /// </summary>
        /// <param name="key"></param>
        public GridColumnLayout(IHtmlHelper helper,string key)
            : base(helper)
        {
            this.Model = new GridColumnLayoutModel(helper);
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
