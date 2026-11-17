using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
using Infragistics.Web.Mvc.TreeGrid;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// TreeGrid definition containing methods that can be chained. Implementation of the Fluent design pattern which allows the control
	/// to be configured directly in the view
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class TreeGridWrapper<T> : BaseGridWrapper<TreeGridModel, TreeGridWrapper<T>> where T : class
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion // Members

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public TreeGridWrapper(IHtmlHelper helper):base(helper)
		{
			this._helper = helper;
			this.Model = new TreeGridModel(helper);
			//this.Model.HtmlHelper = helper;
		}

        public TreeGridWrapper()
        {
        }
		#endregion // Constructor


		#region Setters (Chaining)
		/// <summary>
		/// locale settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> Locale(Action<TreeGridLocaleBuilder<TreeGridLocale>> builder)
		{
			var b = new TreeGridLocaleBuilder<TreeGridLocale>();
			builder(b);
			this.Model.Locale = b.Locale;
			return this;
		}
		/// <summary>
		/// a list of grid features (Paging, Sorting, Filtering, etc.)
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> Features(Action<TreeGridFeatureBuilder<T>> builder)
		{
			var b = new TreeGridFeatureBuilder<T>();
			builder(b);
			this.Model.Features = b.Features;
			return this;
		}

		/// <summary>
		/// <see cref="GridModel.Columns"/>
		/// allows for using lambda expressions in the view
		/// </summary>
		/// <returns></returns>
		public TreeGridWrapper<T> Columns(Action<GridColumnBuilder<T>> builder)
		{
			var b = new GridColumnBuilder<T>();
			builder(b);
			this.Model.Columns = b.Columns;
			return this;
		}

		/// <summary>
		/// Property name of the array of child data in a hierarchical data source.
		/// </summary>
		/// <param name="key"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> ChildDataKey(string key)
		{
			this.Model.ChildDataKey = key;
			return this;
		}
		/// <summary>
		/// Specifies the indentation (in pixels or percent) for a tree grid row. Nested indentation is achieved by calculating the level times the indentation value. Ex: '10px' or '5%'. Default is 30.
		/// </summary>
		/// <param name="indentation"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> Indentation(string indentation)
		{
			this.Model.Indentation = indentation;
			return this;
		}
		/// <summary>
		/// if initial indentation level is set then it is used to be calculated width of the data skip column(usually used when remote load on demand is enabled)
		/// </summary>
		/// <param name="initialIndentationLevel"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> InitialIndentationLevel(int initialIndentationLevel)
		{
			this.Model.InitialIndentationLevel = initialIndentationLevel;
			return this;
		}
		/// <summary>
		/// Specifies if rows(that have child rows) will have an expander image that will allow end users to expand and collapse them. This option can be set only at initialization.
		/// </summary>
		/// <param name="showExpansionIndicator"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> ShowExpansionIndicator(bool? showExpansionIndicator)
		{
			this.Model.ShowExpansionIndicator = showExpansionIndicator;
			return this;
		}
		/// <summary>
		/// Specifies whether or not to render the expansion indicated in its own column. Default is true.
		/// </summary>
		/// <param name="renderExpansionIndicatorColumn"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> RenderExpansionIndicatorColumn(bool renderExpansionIndicatorColumn)
		{
			this.Model.RenderExpansionIndicatorColumn = renderExpansionIndicatorColumn;
			return this;
		}
		/// <summary>
		/// a reference or name of a javascript function which changes first data cell - renders indentation according to databound level
		/// </summary>
		/// <param name="renderFirstDataCellFunction"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> RenderFirstDataCellFunction(string renderFirstDataCellFunction)
		{
			this.Model.RenderFirstDataCellFunction = renderFirstDataCellFunction;
			return this;
		}
		/// <summary>
		/// Reference or name of a JavaScript function responsible for rendering the expansion indicator. This function is called ONLY if renderExpansionIndicatorColumn is set to true.
		/// </summary>
		/// <param name="renderExpansionCellFunction"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> RenderExpansionCellFunction(string renderExpansionCellFunction)
		{
			this.Model.RenderExpansionCellFunction = renderExpansionCellFunction;
			return this;
		}
		/// <summary>
		/// Unique identifier used in a self-referencing flat data source. Used with key to create a relationship among flat data sources.
		/// </summary>
		/// <param name="foreignKeyRootValue"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> ForeignKeyRootValue(object foreignKeyRootValue)
		{
			this.Model.ForeignKeyRootValue = foreignKeyRootValue;
			return this;
		}
        /// <summary>
		/// defines the property in the child layout which holds the non-unique id that links the child layout 
		/// to the parent. in cases of one to many relationships a foreign key will most probably *not* match the primary
		/// key of the child layout, so it will need to be defined. in one to one relationships the ForeignKey may be the
		/// same as the PrimaryKey.
		/// Note that when binding to flat data, the ChildDataKey option also needs to be set to an existing object that's of type ICollection (or a type that implements ICollection).
		/// </summary>
		/// <param name="foreignKey"></param>
		/// <returns></returns>
		public new TreeGridWrapper<T> ForeignKey(string foreignKey)
        {
            this.Model.ForeignKey = foreignKey;
            return this;
        }
        /// <summary>
        /// Specifiec TreeGridDataSource settings
        /// </summary>
        /// <param name="builder">The builder.</param>
        /// <returns></returns>
        public TreeGridWrapper<T> DataSourceSettings(Action<TreeGridDataSourceSettingsBuilder<T>> builder)
		{
			var s = new TreeGridDataSourceSettingsBuilder<T>();
			builder(s);
			this.Model.DataSourceSettings = s.Settings;
			return this;
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="lod"></param>
		/// <returns></returns>
		public TreeGridWrapper<T> EnableRemoteLoadOnDemand(bool lod)
		{
			this.Model.EnableRemoteLoadOnDemand = lod;
			return this;
		}

		#endregion // Setters

		#region Public Methods
		/// <summary>
		/// renders the tree grid on the Mvc View
		/// </summary>
		/// <returns></returns>
		public override HtmlString Render()
		{
			return new HtmlString(new TreeGridRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods

	}
}