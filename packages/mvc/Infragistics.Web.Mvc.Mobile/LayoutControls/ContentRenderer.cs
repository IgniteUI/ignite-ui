using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class ContentRenderer: MobileRendererBase
	{
		#region Constructor
		public ContentRenderer(HtmlHelper helper, ContentModel model)
			: base(helper, model as MobileModelBase)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._container = model;
			_context = helper.ViewContext;
			_writer = _context.Writer;
		}
		/*public ContentRenderer(HtmlHelper helper, ContentModel model, ViewContext context)
			: base(helper, model as MobileModelBase)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._container = model;
			_context = context;
			_writer = _context.Writer;
		}*/
		#endregion //Constructor

		#region Members
		private ContentModel _container;
		private ViewContext _context;
		private System.IO.TextWriter _writer;
		#endregion

		#region Public Properties

		/// <summary>
		/// Renders the closing tag after content has been rendered
		/// </summary>
		/// <returns></returns>
		public virtual string BeginRender()
		{
			string result = Render(TagRenderMode.StartTag);
			if (this._writer != null)
				this._writer.Write(result);
			return result;
		}

		/// <summary>
		/// Renders the closing tag after content has been rendered
		/// </summary>
		/// <returns></returns>
		public override string EndRender()
		{
			//if (this._writer != null)
			//	this._writer.Write("</" + this.TagName + ">");
			return "</" + this.TagName + ">" + base.EndRender();
		}
		
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return string.Empty; }
		}

		/// <summary>
		/// Returns the writer, if there is one
		/// </summary>
		protected System.IO.TextWriter Writer
		{
			get { return _writer; }
		}
		
		#endregion //Public Properties

		#region Overrides
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return string.Empty;
			}
		}
		#endregion

	}
}