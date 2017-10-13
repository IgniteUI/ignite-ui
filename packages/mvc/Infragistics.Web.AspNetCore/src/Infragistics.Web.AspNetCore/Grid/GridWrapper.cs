using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
using Infragistics.Web.Mvc.Grid;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Grid definition containing methods that can be chained. Implementation of the Fluent design pattern which allows the control
    /// to be configured directly in the view
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GridWrapper<T> : BaseGridWrapper<GridModel, GridWrapper<T>> where T : class 
    {
        #region Members
        private IHtmlHelper _helper;
        #endregion // Members

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public GridWrapper(IHtmlHelper helper):base(helper)
        {
            this._helper = helper;
            this.Model = new GridModel(helper);
        }


		#endregion

		#region Setters (Chaining)
		/// <summary>
		/// locale settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public GridWrapper<T> Locale(Action<GridLocaleBuilder<GridLocale>> builder)
		{
			var b = new GridLocaleBuilder<GridLocale>();
			builder(b);
			this.Model.Locale = b.Locale;
			return this;
		}
		/// <summary>
		/// a list of grid features (Paging, Sorting, Filtering, etc.)
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public GridWrapper<T> Features(Action<GridFeatureBuilder<T>> builder)
		{
			var b = new GridFeatureBuilder<T>();
			builder(b);
			this.Model.Features = b.Features;
			return this;
		}

		/// <summary>
		/// <see cref="GridModel.Columns"/>
		/// allows for using lambda expressions in the view
		/// </summary>
		/// <returns></returns>
		public GridWrapper<T> Columns(Action<GridColumnBuilder<T>> builder)
		{
			var b = new GridColumnBuilder<T>();
			builder(b);
			this.Model.Columns = b.Columns;
			return this;
		}

		/// <summary>
		/// a list of column layouts (hierarchical grid)
		/// </summary>
		/// <param name="layouts"></param>
		/// <returns></returns>
		public GridWrapper<T> ColumnLayouts(Action<GridColumnLayoutBuilder<T>> layouts)
		{
			//var b = new GridColumnLayoutBuilder<T>(this.Model.DataSource);
			var b = new GridColumnLayoutBuilder<T>(_helper);
			layouts(b);
			this.Model.ColumnLayouts = b.Grids;
			return this;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="autoGenerateLayouts"></param>
		/// <returns></returns>
		public GridWrapper<T> AutoGenerateLayouts(bool autoGenerateLayouts)
		{
			this.Model.AutoGenerateLayouts = autoGenerateLayouts;
			return this;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="lod"></param>
		/// <returns></returns>
		public GridWrapper<T> LoadOnDemand(bool lod)
		{
			this.Model.LoadOnDemand = lod;
			return this;
		}

        /// <summary>
        /// 
        /// </summary>
        /// <param name="settings"></param>
        /// <returns></returns>
        public GridWrapper<T> ScrollSettings(Action<Infragistics.Web.Mvc.Grid.ScrollSettingsWrapper> settings)
        {
            var b = new Infragistics.Web.Mvc.Grid.ScrollSettingsWrapper();
            settings(b);
            this.Model.ScrollSettings = b.settings;
            return this;
        }


        #endregion

        #region Methods
        /// <summary>
        /// renders the tree grid on the Mvc View
        /// </summary>
        /// <returns></returns>
        public override HtmlString Render()
		{
			return (new GridRenderer(this._helper, this.Model).Render());
		}
		#endregion
	}
}