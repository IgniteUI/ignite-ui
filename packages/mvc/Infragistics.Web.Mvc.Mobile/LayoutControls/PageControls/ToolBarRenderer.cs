using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class ToolBarRenderer : ContentRenderer
	{
		#region Constructor
		public ToolBarRenderer(HtmlHelper helper, PageCaptionModel model)
			: base(helper, model as ContentModel)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._container = model;
		}
		#endregion //Constructor

		#region Members
		private PageCaptionModel _container;
		#endregion

		#region Public Properties


		
		#endregion //Public Properties

		#region Overrides
		/// <summary>
		/// This handled in order to render the options
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			if (this._container.FixedOptions.Fixed)
				tag.MergeAttributes(this._container.FixedOptions.ToHtmlAttributes());
		}
		#endregion

	}
}