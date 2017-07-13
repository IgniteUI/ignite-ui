using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class CheckBoxRenderer: MobileRendererBase
	{
		#region Constructor
		public CheckBoxRenderer(HtmlHelper helper, CheckBoxModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._checkBox = model;
		}
		#endregion //Constructor

		#region Members
		private CheckBoxModel _checkBox;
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
			// name, which is used to persist client value between postbacks
			string id = this._checkBox.InputName;
			if (!string.IsNullOrEmpty(id))
			{
				tag.MergeAttribute("name", id);
				string val = this._checkBox.Value;
				// render value: for group box use ID, otherwise use "true"
				if (string.IsNullOrEmpty(val))
					val = "true";
				tag.MergeAttribute("value", val);
			}
			//
			tag.MergeAttribute("type", "checkbox");
			bool? check = this._checkBox.Checked;
			if (check.HasValue && check.Value)
				tag.MergeAttribute("checked", "checked");
		}
		
		/// <summary>
		/// This is handled to output the label after the input.
		/// </summary>
		/// <param name="builder"></param>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			TagBuilder label = new TagBuilder("label");
			label.MergeAttribute("for", this._checkBox.ID);
			// ensure that content of LABEL is not empty, otherwise, it can trigger collapsed height
			string txt = this._checkBox.Text;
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