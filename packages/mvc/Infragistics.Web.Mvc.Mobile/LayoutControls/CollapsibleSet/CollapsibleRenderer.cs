using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class CollapsibleRenderer: ContentRenderer
	{
		#region Constructor
		public CollapsibleRenderer(HtmlHelper helper, CollapsibleModel model)
			: base(helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._collapsible = model;
		}
		#endregion //Constructor

		#region Members
		private CollapsibleModel _collapsible;
		#endregion

		#region Public Properties
		
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return string.Empty; }
		}
		
		#endregion //Public Properties

		#region Overrides

		public override string BeginRender()
		{
			string id = this._collapsible.ID;
			if (string.IsNullOrEmpty(id))
			{
				id = this._collapsible.InputName;
				if (!string.IsNullOrEmpty(id))
					this._collapsible.ID = id;
			}
			string result = Render(TagRenderMode.Normal);
			result = StringExtensions.ReplaceLast(result, "</div>", "");
			if (this.Writer != null)
				this.Writer.Write(result);
			return result;
		}
		/// <summary>
		/// This handled in order to render the options
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			tag.InnerHtml = "<h2>" + this._collapsible.HeaderText + "</h2>";
		}

		/// <summary>
		/// This is handled to output the javascript and hidden field which allow to persist Collapsed state after a postback.
		/// </summary>
		/// <param name="builder"></param>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			string name = this._collapsible.InputName;
			if (string.IsNullOrEmpty(name))
				return;
			// render javascript which will process collapse/expand events and adjust value in hidden field
			StringBuilder str = new StringBuilder();
			str.Append("<script type=\"text/javascript\">$(function(){");
			// note: after a postback $(function(){...} can be called before widget is created: use delay
			str.Append("setTimeout(function(){var c=$('#" + this._collapsible.ID + "');");
			str.Append("if(!c[0]||c[0]._xx)return;c[0]._xx=1;c.bind({'collapse expand':function(e){$('input[name=\"" + name + "\"]').val(''+e.type);}});},500);");
			str.Append("});</script>");
			str.Append("<input type='hidden' name='" + name + "' value='" + (!this._collapsible.Collapsed.HasValue || this._collapsible.Collapsed.Value ? "collapse" : "expand") + "'/>");
			builder.Append(str.ToString());
		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "collapsible";
			}
		}
		#endregion

	}
}