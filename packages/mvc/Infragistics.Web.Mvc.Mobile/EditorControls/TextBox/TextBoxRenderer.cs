using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class TextBoxRenderer : FormWidgetRendererBase
	{
		#region Constructor
		public TextBoxRenderer(HtmlHelper helper, TextBoxModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._textBox = model;
		}
		#endregion //Constructor

		#region Members
		private TextBoxModel _textBox;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
				if (this._textBox.Mode == TextEditorTextMode.Multiline)
					return "textarea";
				return "input";
			}
		}
		
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return string.Empty; }
		}
		
		#endregion //Public Properties

		#region Overrides

		/// <summary>
		/// This handled in order to render the options
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			// render name, which is used to persist client value between postbacks
			string id = this._textBox.InputName;
			if (!string.IsNullOrEmpty(id))
				tag.MergeAttribute("name", id);
			//
			switch (this._textBox.Mode)
			{
				case TextEditorTextMode.Password:
					tag.MergeAttribute("type", "password");
					break;
				case TextEditorTextMode.Search:
					tag.MergeAttribute("type", "search");
					break;
				case TextEditorTextMode.Text:
					tag.MergeAttribute("type", "text");
					break;
			}
			if (!string.IsNullOrEmpty(this._textBox.Text))
			{
				if (this._textBox.Mode == TextEditorTextMode.Multiline)
					tag.InnerHtml = this._textBox.Text;
				else
					tag.MergeAttribute("value", this._textBox.Text);
			}
		}

		/// <summary>
		/// Overrides in order to render script to disable the textinput on page create if necessary
		/// </summary>
		/// <param name="builder"></param>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			if (this._textBox.Disabled)
			{
				builder.Append("<script type='text/javascript'>\r\n");
				builder.Append("var _disabledOnce_" + this._textBox.ID + " = false;\r\n");
				builder.Append("$(document).bind('create pagecreate', function () {\r\n");
				builder.Append("\tif (!_disabledOnce_" + this._textBox.ID + ") $('#" + this._textBox.ID + "').textinput('disable');\r\n");
				builder.Append("\t_disabledOnce_" + this._textBox.ID + " = true;\r\n");
				builder.Append("});\r\n");
				builder.Append("</script>\r\n");
			}
		}
		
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