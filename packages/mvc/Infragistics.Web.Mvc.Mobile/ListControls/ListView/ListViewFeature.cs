#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Text;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region ListViewFeature
	/// <summary>
    /// base class for all list view features
    /// </summary>
	public abstract class ListViewFeature : MobileModelWidgetBase
    {
        #region Abstract Method definitions
        /// <summary>
        /// name of the feature, need to be set by every feature
        /// </summary>
        public virtual string Name 
        {
            get { return GetString("name"); }
        }

        /// <summary>
        /// this is an abstract method that every feature need to implement in case it does any additional transformations on the data source
        /// such as sorting, filtering, paging 
        /// </summary>
        /// <param name="queryString"></param>
		/// <param name="listView"></param>
        /// <param name="queryable"></param>
        public abstract void TransformDataSource(NameValueCollection queryString, IListViewModel listView, out IQueryable queryable);
        #endregion // Abstract Method definitions

        #region HandleResponse
        /// <summary>
        /// should be implemented in classes where necessary
        /// </summary>
        /// <param name="result"></param>
        public virtual void HandleResponse(LargeJsonResult result)
        {

        }
		
        /// <summary>
        /// accepts a wrapped list response
        /// </summary>
        /// <param name="response"></param>
        public virtual void HandleResponse(WrappedListViewResponse response)
        {

        }
        #endregion

		#region Overrides
		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return Name; } }
		/// <summary>
		/// Converts a string that is used for the options (in JS init) to a string used for html markup instantiation
		/// </summary>
		/// <param name="option"></param>
		/// <returns></returns>
		protected override string ToJqmAttributeString(string option)
		{
			string val = base.ToJqmAttributeString(option);
			return base.ToJqmAttributeString(this.Name).Substring(1) + "-" + val;
		}
		#endregion
	}
    #endregion // ListView Feature

	#region ITemplateFeature
	/// <summary>
	/// Features that have template properties should implement this to 
	/// send the template down as html rather than an html attribute
	/// </summary>
	public interface ITemplateFeature
	{
		/// <summary>
		/// Render all templates properties as li inside the ul
		/// </summary>
		/// <param name="ul">The unordered list that define's the features list and will contain the template li</param>
		/// <param name="ulSelector">A jquery selector pointing to the ul element defining the layout that has this sorting feature</param>
		/// <returns>Null if no template or defines an actual template.  
		/// Pair object if using a selector to define template html</returns>
		object RenderTemplates(System.Web.Mvc.TagBuilder ul, string ulSelector);
	}
	#endregion
}