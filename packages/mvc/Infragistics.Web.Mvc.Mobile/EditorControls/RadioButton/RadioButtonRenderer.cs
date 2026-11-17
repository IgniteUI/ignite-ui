using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class RadioButtonRenderer: MobileRendererBase
	{
		#region Constructor
		public RadioButtonRenderer(HtmlHelper helper, RadioButtonModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._radioButton = model;
		}
		#endregion //Constructor

		#region Members
		private RadioButtonModel _radioButton;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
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
			tag.MergeAttribute("type", "radio");
			if (this._radioButton.Selected.HasValue && this._radioButton.Selected.Value)
				tag.MergeAttribute("checked", "checked");
			if (!string.IsNullOrEmpty(this._radioButton.GroupName))
				tag.MergeAttribute("name", this._radioButton.GroupName);
			// render index of radio button (it is used to persist value from client)
			string value = this._radioButton.Value;
			if (!string.IsNullOrEmpty(value))
				tag.MergeAttribute("value", value);
		}

		/// <summary>
		/// This is handled to output the label after the input.
		/// </summary>
		/// <param name="builder"></param>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			TagBuilder label = new TagBuilder("label");
			label.MergeAttribute("for", this._radioButton.ID);
			// ensure that content of LABEL is not empty, otherwise, it can trigger collapsed height
			string txt = this._radioButton.Text;
			label.InnerHtml = string.IsNullOrEmpty(txt) ? "&nbsp;" : txt;
			builder.Append(label.ToString(TagRenderMode.Normal));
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