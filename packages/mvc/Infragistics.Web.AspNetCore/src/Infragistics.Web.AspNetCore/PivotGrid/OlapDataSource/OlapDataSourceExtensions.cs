using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Container of OlapDataSourceWidget.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        /// <summary>
        /// Renders the specified OLAP data source model.
        /// </summary>
        /// <param name="olapDataSourceModel">The OLAP data source model.</param>
        /// <returns></returns>
        public HtmlString OlapDataSource(OlapDataSourceModel olapDataSourceModel)
        {
            if (olapDataSourceModel == null)
                throw new System.ArgumentNullException("olapDataSourceModel");

            OlapDataSourceRenderer renderer = new OlapDataSourceRenderer(this.Helper, olapDataSourceModel);
            return new HtmlString(renderer.Render());
        }

        /// <summary>
        /// Renders the OLAP data source with the specified id and model.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="olapDataSourceModel">The OLAP data source model.</param>
        /// <returns></returns>
        public HtmlString OlapDataSource(string id, OlapDataSourceModel olapDataSourceModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");
            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
            if (olapDataSourceModel == null)
                throw new System.ArgumentNullException("olapDataSourceModel");
            olapDataSourceModel.ID = id;

            return new HtmlString(new OlapDataSourceRenderer(this.Helper, olapDataSourceModel).Render());
        }

        /// <summary>
        /// Creates a wrapper to chain initialization properties on for the igOlapDataSource control.
        /// </summary>
        /// <returns>OlapDataSource model wrapper</returns>
        public OlapDataSourceWrapper OlapDataSource()
        {
            return new OlapDataSourceWrapper(this.Helper);
        }
    }
}