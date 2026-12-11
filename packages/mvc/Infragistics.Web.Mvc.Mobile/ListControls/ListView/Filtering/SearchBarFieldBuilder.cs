#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
using System.Linq.Expressions;
using System.Web.Mvc;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region SearchBarFieldBuilder
	/// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the SearchBarField collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class SearchBarFieldBuilder<T> : ICollection<SearchBarField> where T : class
    {
        #region Members
        private List<SearchBarField> searchBarFields = new List<SearchBarField>();
        #endregion // Members

        #region searchBarFields
        /// <summary>
		/// list of SearchBarField objects 
        /// </summary>
        public List<SearchBarField> SearchBarFields
        {
            get
            {
                return this.searchBarFields;
            }
        }
        #endregion //searchBarFields

		#region SearchBarField
		/// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
		public SearchBarFieldWrapper SearchBarField()
        {
			var searchBarFieldWrapper = new SearchBarFieldWrapper();
			searchBarFields.Add(searchBarFieldWrapper.SearchField);
			return searchBarFieldWrapper;
        }
		#endregion //SearchBarField

		#region SearchBarFieldFor
		/// <summary>
		///  Create a search bar field for a property
		/// </summary>
		/// <param name="propSpec"></param>
		/// <typeparam name="TProperty"></typeparam>
		/// <returns></returns>
		public SearchBarFieldWrapper SearchBarFieldFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;

			var t = typeof(TProperty);
			var key = e.Member.Name;

			var searchBarFieldWrapper = new SearchBarFieldWrapper();
			searchBarFieldWrapper.SearchField.FieldName = key;
			ModelMetadata metadata = ModelMetadata.FromLambdaExpression(propSpec, new ViewDataDictionary<T>());
			if (metadata != null && !string.IsNullOrEmpty(metadata.DisplayName))
			{
				searchBarFieldWrapper.SearchField.Text = metadata.DisplayName;
			}
			searchBarFields.Add(searchBarFieldWrapper.SearchField);
			return searchBarFieldWrapper;
		}
		#endregion //SearchBarField

		#region Overrides
		/// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<SearchBarField> GetEnumerator()
        {
            return searchBarFields.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return searchBarFields.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<SearchBarField>.Add(SearchBarField s)
        {
            searchBarFields.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<SearchBarField>.Clear()
        {
            searchBarFields.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<SearchBarField>.Remove(SearchBarField s)
        {
            return searchBarFields.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<SearchBarField>.IsReadOnly
        {
            get
            {
                return false;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<SearchBarField>.Count
        {
            get
            {
                return searchBarFields.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<SearchBarField>.Contains(SearchBarField s)
        {
            return searchBarFields.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<SearchBarField>.CopyTo(SearchBarField[] array, int arrayIndex)
        {
            searchBarFields.CopyTo(array, arrayIndex);
        }
        #endregion // Overrides
    }
    #endregion
}