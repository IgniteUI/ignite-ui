#region usings
using System;
using System.Collections.Generic;
//using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewCustomBindingWrapper
    /// <summary>
    /// wrapper around the ListViewCustomBinding class. Allows for the same methods to be defined as the property names
    /// </summary>
    [Serializable]
    public class ListViewCustomBindingWrapper<T> where T : class
    {
        #region Members
        private ListViewCustomBinding c;
        #endregion Members

        #region Chained Methods
        /// <summary>
        /// constructor accepting a data key and a type 
        /// </summary>
        /// <param name="key"></param>
        /// <param name="dataType"></param>
        public ListViewCustomBindingWrapper(string key, Type dataType)
        {
            c = new ListViewCustomBinding();
            c.FieldName = key;
			c.DataType = DataUtils.GetBindingType(dataType);
        }


        /// <summary>
        /// <see cref="ListViewCustomBinding.DataType"/>
        /// </summary>
        /// <param name="dataType"></param>
        /// <returns></returns>
        public ListViewCustomBindingWrapper<T> DataType(string dataType)
        {
            c.DataType = dataType;
            return this;
        }
		/// <summary>
        /// <see cref="ListViewCustomBinding"/>
        /// </summary>
        public ListViewCustomBinding CustomBinding
        {
            get
            {
                return this.c;
            }
        }
        #endregion // Chained Methods
    }
    #endregion //ListViewCustomBindingWrapper
}
