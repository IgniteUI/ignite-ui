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
    #region SortingSortedFieldsBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ListViewSortedField collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class SortingSortedFieldsBuilder<T> : ICollection<ListViewSortedField> where T : class
    {
        #region Members
        private List<ListViewSortedField> sortedFields = new List<ListViewSortedField>();
        #endregion

		#region SortedFields
		/// <summary>
        /// List of sorted fields
        /// </summary>
        public List<ListViewSortedField> SortedFields
        {
            get
            {
                return this.sortedFields;
            }
        }
        #endregion // sortedFields

        #region  Chained Methods
        /// <summary>
        /// returns an object of ListViewSortedFieldWrapper which can be chained
        /// </summary>
        /// <returns></returns>
		public ListViewSortedFieldWrapper SortedField()
        {
			var sortedField = new ListViewSortedFieldWrapper();
			sortedFields.Add(sortedField.SortedField);
			return sortedField;
        }

		/// <summary>
		///  Lambda expression
		/// </summary>
		/// <param name="propSpec">The property to convert into a sorted field</param>
		/// <typeparam name="TProperty"></typeparam>
		/// <param name="direction">The direction of the sorted field</param>
		/// <returns></returns>
		public ListViewSortedFieldWrapper SortedFieldFor<TProperty>(Expression<Func<T, TProperty>> propSpec, SortMode direction)
		{
			var e = propSpec.Body as MemberExpression;

			var t = typeof(TProperty);
			var key = e.Member.Name;

			var sortedField = new ListViewSortedFieldWrapper();
			sortedField.SortedField.FieldName = key;
			sortedField.SortedField.Direction = direction;

			sortedFields.Add(sortedField.SortedField);
			return sortedField;
		}
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ListViewSortedField> GetEnumerator()
        {
            return sortedFields.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return sortedFields.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<ListViewSortedField>.Add(ListViewSortedField s)
        {
            sortedFields.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ListViewSortedField>.Clear()
        {
            sortedFields.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ListViewSortedField>.Remove(ListViewSortedField s)
        {
            return sortedFields.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ListViewSortedField>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ListViewSortedField>.Count
        {
            get
            {
                return sortedFields.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ListViewSortedField>.Contains(ListViewSortedField s)
        {
            return sortedFields.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ListViewSortedField>.CopyTo(ListViewSortedField[] array, int arrayIndex)
        {
            sortedFields.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //SortingSortedFieldsBuilder
}