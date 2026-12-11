#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewFilteredFieldWrapper
    /// <summary>
    /// class used to wrap the ListViewFilteredField, so that methods with the same names as props can be exposed
    /// and we can configure the MVC mobile listView via Lambda expressions in the View
    /// </summary>
    public class ListViewFilteredFieldWrapper
    {
        #region Members
        private ListViewFilteredField s = new ListViewFilteredField();
        #endregion // Members

		#region SortedField
		/// <summary>
		/// returns the wrapped ListViewFilteredField object
        /// </summary>
        public ListViewFilteredField FilteredField
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods

		/// <summary>
		/// see ListViewFilteredField.fieldName
		/// </summary>
		/// <param name="fieldName"></param>
		/// <returns></returns>
		public ListViewFilteredFieldWrapper FieldName(string fieldName)
		{
			this.s.FieldName = fieldName;
			return this;
		}
		/// <summary>
		/// see ListViewFilteredField.SearchValue
		/// </summary>
		/// <param name="searchValue"></param>
		/// <returns></returns>
		public ListViewFilteredFieldWrapper SearchValue(object searchValue)
		{
			this.s.SearchValue = searchValue;
			return this;
		}
		/// <summary>
		/// see ListViewFilteredField.Condition
		/// </summary>
		/// <param name="condition"></param>
		/// <returns></returns>
		public ListViewFilteredFieldWrapper Condition(string condition)
		{
			this.s.Condition = condition;
			return this;
		}
		/// <summary>
		/// see ListViewFilteredField.Logic
		/// </summary>
		/// <param name="logic"></param>
		/// <returns></returns>
		public ListViewFilteredFieldWrapper Logic(string logic)
		{
			this.s.Logic = logic;
			return this;
		}
        #endregion // wrapped methods
    }
    #endregion //ListViewFilteredFieldWrapper
}