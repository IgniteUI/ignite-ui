#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewSortedFieldWrapper
    /// <summary>
    /// class used to wrap the ListViewSortedField, so that methods with the same names as props can be exposed
    /// and we can configure the MVC mobile listView via Lambda expressions in the View
    /// </summary>
    public class ListViewSortedFieldWrapper
    {
        #region Members
        private ListViewSortedField s = new ListViewSortedField();
        #endregion // Members

		#region SortedField
		/// <summary>
		/// returns the wrapped ListViewSortedField object
        /// </summary>
        public ListViewSortedField SortedField
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods

		/// <summary>
		/// see ListViewSortedField.fieldName
		/// </summary>
		/// <param name="fieldName"></param>
		/// <returns></returns>
		public ListViewSortedFieldWrapper FieldName(string fieldName)
		{
			this.s.FieldName = fieldName;
			return this;
		}
		/// <summary>
		/// see ListViewSortedField.Direction
		/// </summary>
		/// <param name="direction"></param>
		/// <returns></returns>
		public ListViewSortedFieldWrapper Direction(SortMode direction)
		{
			this.s.Direction = direction;
			return this;
		}
        #endregion // wrapped methods
    }
    #endregion //ListViewSortedFieldWrapper
}