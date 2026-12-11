#region usings
using System;
using System.Linq;
using System.Web.Mvc;
using Infragistics.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{

    #region ListViewExtensions
    /// <summary>
    /// HTML Helper extension methods 
    /// </summary>
	public partial class InfragisticsMobileSuite<TModel>
    {
        #region IG ListView extensions 
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="listViewModel"></param>
		/// <returns></returns>
		public MvcHtmlString ListView(IListViewModel listViewModel)
		{
			if (listViewModel == null)
				throw new ArgumentNullException("listViewModel");

			listViewModel.HtmlHelper = this.Helper;
			listViewModel.DataBind();
			ListViewRenderer renderer = new ListViewRenderer(this.Helper, listViewModel);
			return MvcHtmlString.Create(renderer.Render());
		}

        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="listViewModel"></param>
        /// <returns></returns>
        public MvcHtmlString ListView(string id, IListViewModel listViewModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");

            if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (listViewModel == null)
                throw new ArgumentNullException("listViewModel");

            listViewModel.ID = id;
            listViewModel.HtmlHelper = this.Helper;
            listViewModel.DataBind();
			ListViewRenderer renderer = new ListViewRenderer(this.Helper, listViewModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        /// <summary>
        /// Chainable list view 
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <returns></returns>
        public IListView<T> ListView<T>() where T : class
        {
            return new ListView<T>(this.Helper);
        }

        /// <summary>
        /// Chainable list view accepting the data source as a parameter 
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="model"></param>
        /// <returns></returns>
		public IListView<T> ListView<T>(IQueryable<T> model) where T : class
        {
            return new ListView<T>(this.Helper).DataSource(model);
		}
		#endregion //IG ListView extensions
	}
    #endregion
}