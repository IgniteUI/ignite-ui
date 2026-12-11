using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Text;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Contains common rendering functionality for all mobile widgets.
	/// </summary>
	public abstract class MobileRendererBase : RendererBase
	{
		#region Members
		private MobileModelBase _model;
		private HtmlHelper _helper;
		#endregion

		/// <summary>
		/// Default constructor.
		/// </summary>
		public MobileRendererBase()
			: base()
		{
		}

		/// <summary>
		/// Create a renderer with the given helper and model
		/// </summary>
		/// <param name="helper"></param>
		/// <param name="model"></param>
		public MobileRendererBase(HtmlHelper helper, MobileModelBase model)
			: base()
		{
			_helper = helper;
			_model = model;
		}

		#region Public Methods
		/// <summary>
		/// Renders the html for this model
		/// </summary>
		/// <returns></returns>
		public virtual string Render()
		{
			return Render(TagRenderMode.Normal);
		}

		/// <summary>
		/// Rendes the element with the given mode
		/// </summary>
		/// <param name="renderMode"></param>
		/// <returns></returns>
		protected virtual string Render(TagRenderMode renderMode)
		{
			if (string.IsNullOrEmpty(this._model.ID))
			{
				this._model.ID = this._helper.GenerateSequentialID(this._model.IdName);
			}
			string id = this._model.ID;
			id = id.Replace('.', '_').Replace('[', '_').Replace(']', '_');
			TagBuilder element = new TagBuilder(this.TagName);
			element.MergeAttribute("id", id);
			if (!string.IsNullOrEmpty(this.RoleName))
				element.MergeAttribute("data-" + MobileModelBase.JQueryMobileNamespace + "role", this.RoleName);
			element.MergeAttributes(this._model.ToHtmlAttributes());
			if (this._model is MobileWidgetBase)
				element.MergeAttributes((this._model as MobileWidgetBase).HtmlAttributes);
			BeforeRenderingElement(element);

			StringBuilder builder = new StringBuilder();

			if (this.UseLoader && !string.IsNullOrEmpty(this.Resource) && !IsResourceRequested(this.Resource))
			{
				RequestResource(this.Resource);
				builder.Append("<script type='text/javascript'>\r\n");
				builder.Append("$.ig.loader('");
				builder.Append(this.Resource);
				builder.Append("');\r\n");
				builder.Append("</script>\r\n");
			}
			if (!string.IsNullOrEmpty(this.MinimumJQueryMobileVersion))
			{
				builder.Append("<script type='text/javascript'>\r\n");
				builder.Append("var reqVersion = '" + this.MinimumJQueryMobileVersion + "'.split('.');\r\n");
				builder.Append("var version = $.mobile.version.split('.');\r\n");
				builder.Append("for (var x = 0; x < reqVersion.length; ++x)\r\n{\r\n");
				builder.Append("\tvar reqNum = parseInt(reqVersion[x]), jqmNum = parseInt(version[x]);\r\n");
				builder.Append("\tif (jqmNum > reqNum) break;\r\n");
				builder.Append("\tif ((isNaN(jqmNum) && reqVersion > 0) || jqmNum < reqNum){ alert('" + string.Format(SR.GetString("JQueryMobileVersionTooLowErrorMessage"), this.MinimumJQueryMobileVersion, this.GetType().Name.Replace("Renderer", "")) + "'); break; }\r\n");
				builder.Append("}\r\n");
				builder.Append("</script>\r\n");
			}

			builder.Append(element.ToString(renderMode));
			AfterRenderedElement(builder);

			return builder.ToString();
		}

        /// <summary>
        /// Trailing markup to be rendered here.
        /// </summary>
        /// <returns>Markup to complete a widget rendering.</returns>
        public virtual string EndRender()
        {
            StringBuilder builder = new StringBuilder();
#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return builder.ToString();
        }

		#endregion //Public Methods

		#region Protected Methods
		/// <summary>
		/// This is called to adjust the html or attributes of the html that will be rendered
		/// </summary>
		protected virtual void BeforeRenderingElement(TagBuilder tag)
		{
		}

		/// <summary>
		/// This is called after the the element has been added to string builder
		/// </summary>
		protected virtual void AfterRenderedElement(StringBuilder builder)
		{
		}

		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected virtual string TagName
		{
			get
			{
				return "div";
			}
		}

		/// <summary>
		/// A string representing the minimum version of jquery mobile required for this widget
		/// </summary>
		protected virtual string MinimumJQueryMobileVersion
		{
			get
			{
				return string.Empty;
			}
		}

		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected abstract string RoleName{ get; }

		/// <summary>
		/// Returns the html helper used for this renderer
		/// </summary>
		protected HtmlHelper Helper { get { return _helper; } }
		#endregion

	}
}