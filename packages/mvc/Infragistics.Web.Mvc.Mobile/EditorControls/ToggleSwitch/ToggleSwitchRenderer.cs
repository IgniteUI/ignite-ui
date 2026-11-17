using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class ToggleSwitchRenderer : BaseSliderRenderer
	{
		#region Constructor
		public ToggleSwitchRenderer(HtmlHelper helper, ToggleSwitchModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._toggleSwitch = model;
		}
		#endregion //Constructor

		#region Members
		private ToggleSwitchModel _toggleSwitch;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
				return "select";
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
			string optionsHtml = "";
			bool? switched = this._toggleSwitch.SwitchedState;
			string selected = switched.HasValue && switched.Value ? " selected='selected'" : string.Empty;
			optionsHtml += string.Format("<option value='false'>{0}</option>", this._toggleSwitch.OffText);
			optionsHtml += string.Format("<option value='true'{1}>{0}</option>", this._toggleSwitch.OnText, selected);
			string name = this._toggleSwitch.InputName;
			if (!string.IsNullOrEmpty(name))
				tag.MergeAttribute("name", name);
			tag.InnerHtml = optionsHtml;
		}

		/// <summary>
		/// This is handled in order to render script to set the width
		/// </summary>
		/// <param name="builder"></param>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			if (!string.IsNullOrEmpty(this._toggleSwitch.Width))
			{
				builder.Append("<script type='text/javascript'>\r\n");
				builder.Append(" $(document).bind('create pagecreate', function () {");
				builder.Append(" $('#" + this._toggleSwitch.ID + "').next().css('width', '" + this._toggleSwitch.Width + "');");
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
				return "slider";
			}
		}

		#endregion

	}
}