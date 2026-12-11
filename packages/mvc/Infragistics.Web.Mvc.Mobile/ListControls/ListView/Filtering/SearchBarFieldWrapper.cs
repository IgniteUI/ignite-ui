#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region SearchBarFieldWrapper
    /// <summary>
    /// class used to wrap the SearchBarField, so that methods with the same names as props can be exposed
	/// and we can configure the MVC mobile listView via Lambda expressions in the View
    /// </summary>
    public class SearchBarFieldWrapper
    {
        #region Members
        private SearchBarField f = new SearchBarField();
        #endregion

		#region Preset
		/// <summary>
        /// returns the wrapped SearchBarField object
        /// </summary>
		public SearchBarField SearchField
        {
            get
            {
                return f;
            }
        }
        #endregion

        #region Chained methods

		/// <summary>
		/// see SearchBarFieldWrapper.FieldName
		/// </summary>
		/// <param name="fieldName"></param>
		/// <returns></returns>
		public SearchBarFieldWrapper FieldName(string fieldName)
		{
			this.f.FieldName = fieldName;
			return this;
		}

        /// <summary>
		/// see SearchBarField.FilterCondition
        /// </summary>
		/// <param name="filterCondition"></param>
        /// <returns></returns>
		public SearchBarFieldWrapper FilterCondition(string filterCondition)
        {
			this.f.FilterCondition = filterCondition;
            return this;
        }

		/// <summary>
		/// see SearchBarFieldWrapper.Text
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public SearchBarFieldWrapper Text(string text)
		{
			this.f.Text = text;
			return this;
		}

        #endregion

    }
    #endregion
}