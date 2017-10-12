#region usings
using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.IO;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

#endregion //usings

namespace Infragistics.Web.Mvc
{

    #region GridExtensions
    /// <summary>
    /// HTML Helper extension methods 
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region Private Methods
        /// <summary>
        /// Setup main properties of the grid and databind
        /// </summary>
        /// <param name="gridViewModel"></param>
        /// <returns></returns>
        private HtmlString SetupGrid(IGridModel gridViewModel)
        {
            gridViewModel.HtmlHelper = this.Helper;
            gridViewModel.DataBind();
            GridRenderer renderer = new GridRenderer(this.Helper, gridViewModel);
            return (renderer.Render());
        }
        #endregion


        #region IGGrid extensions
        /// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="gridViewModel"></param>
		/// <returns></returns>
		public HtmlString Grid(IGridModel gridViewModel)
		{
			if (gridViewModel == null)
				throw new System.ArgumentNullException("gridViewModel");

            return this.SetupGrid(gridViewModel);
		}

        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="gridViewModel"></param>
        /// <returns></returns>
        public HtmlString Grid(string id, IGridModel gridViewModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (gridViewModel == null)
                throw new System.ArgumentNullException("gridViewModel");

            gridViewModel.ID = id;
            return this.SetupGrid(gridViewModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="gridViewModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Grid(IGridModel gridViewModel, IDictionary<string, object> htmlAttributes)
        {
            if (gridViewModel == null)
                throw new System.ArgumentNullException("gridViewModel");

            gridViewModel.HtmlAttributes = htmlAttributes;
            return this.SetupGrid(gridViewModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="gridViewModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Grid(IGridModel gridViewModel, object htmlAttributes)
        {
            if (gridViewModel == null)
                throw new System.ArgumentNullException("gridViewModel");

            gridViewModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupGrid(gridViewModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="gridViewModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Grid(string id, IGridModel gridViewModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (gridViewModel == null)
                throw new System.ArgumentNullException("gridViewModel");

            gridViewModel.ID = id;
            gridViewModel.HtmlAttributes = htmlAttributes;
            return this.SetupGrid(gridViewModel);
        }

        /// <summary>
        /// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="gridViewModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Grid(string id, IGridModel gridViewModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (gridViewModel == null)
                throw new System.ArgumentNullException("gridViewModel");

            gridViewModel.ID = id;
            gridViewModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupGrid(gridViewModel);
        }

        /// <summary>
        /// Chainable grid 
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <returns></returns>
		public GridWrapper<T> Grid<T>() where T : class
        {
			return new GridWrapper<T>(this.Helper);
        }

        /// <summary>
        /// Chainable grid accepting the HTML attributes as a parameter 
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
		public GridWrapper<T> Grid<T>(IDictionary<string, object> htmlAttributes) where T : class
        {
			return new GridWrapper<T>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Chainable grid accepting the HTML attributes as a parameter 
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
		public GridWrapper<T> Grid<T>(object htmlAttributes) where T : class
        {
			return new GridWrapper<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }

        /// <summary>
        /// Chainable grid accepting the data source as a parameter 
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="model"></param>
        /// <returns></returns>
		public GridWrapper<T> Grid<T>(IQueryable<T> model) where T : class
        {
			return new GridWrapper<T>(this.Helper).DataSource(model);
        }

        /// <summary>
        /// Chainable grid accepting the data source as a parameter and HTML attributes
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="model"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
		public GridWrapper<T> Grid<T>(IQueryable<T> model, IDictionary<string, object> htmlAttributes) where T : class
        {
			return new GridWrapper<T>(this.Helper).HtmlAttributes(htmlAttributes).DataSource(model);
        }

        /// <summary>
        /// Chainable grid accepting the data source as a parameter and HTML attributes
        /// </summary>
        /// <typeparam name="T"></typeparam>
        /// <param name="model"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
		public GridWrapper<T> Grid<T>(IQueryable<T> model, object htmlAttributes) where T : class
        {
			return new GridWrapper<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>).DataSource(model);
        }
        #endregion //IGGrid extensions
    }
    #endregion
}