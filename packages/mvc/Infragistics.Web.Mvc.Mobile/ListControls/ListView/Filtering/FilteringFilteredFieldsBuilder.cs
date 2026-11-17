#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
using System.Linq.Expressions;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region FilteringFilteredFieldsBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ListViewFilteredField collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class FilteringFilteredFieldsBuilder<T> : ICollection<ListViewFilteredField> where T : class
    {
        #region Members
        private List<ListViewFilteredField> filteredFields = new List<ListViewFilteredField>();
        #endregion

		#region filteredFields
		/// <summary>
        /// List of sorted fields
        /// </summary>
        public List<ListViewFilteredField> FilteredFields
        {
            get
            {
                return this.filteredFields;
            }
        }
        #endregion // filteredFields

        #region  Chained Methods
        /// <summary>
        /// returns an object of ListViewFilteredFieldWrapper which can be chained
        /// </summary>
        /// <returns></returns>
		public ListViewFilteredFieldWrapper FilteredField()
        {
			var filtered = new ListViewFilteredFieldWrapper();
			filteredFields.Add(filtered.FilteredField);
			return filtered;
        }

		/// <summary>
		///  Lambda expression
		/// </summary>
		/// <param name="propSpec"></param>
		/// <typeparam name="TProperty"></typeparam>
		/// <returns></returns>
		public ListViewFilteredFieldWrapper FilteredFieldFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;

			var t = typeof(TProperty);
			var key = e.Member.Name;

			var filteredField = new ListViewFilteredFieldWrapper();
			filteredField.FilteredField.FieldName = key;

			filteredFields.Add(filteredField.FilteredField);
			return filteredField;
		}
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ListViewFilteredField> GetEnumerator()
        {
            return filteredFields.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return filteredFields.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<ListViewFilteredField>.Add(ListViewFilteredField s)
        {
            filteredFields.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ListViewFilteredField>.Clear()
        {
            filteredFields.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ListViewFilteredField>.Remove(ListViewFilteredField s)
        {
            return filteredFields.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ListViewFilteredField>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ListViewFilteredField>.Count
        {
            get
            {
                return filteredFields.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ListViewFilteredField>.Contains(ListViewFilteredField s)
        {
            return filteredFields.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ListViewFilteredField>.CopyTo(ListViewFilteredField[] array, int arrayIndex)
        {
            filteredFields.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //FilteringFilteredFieldsBuilder
}