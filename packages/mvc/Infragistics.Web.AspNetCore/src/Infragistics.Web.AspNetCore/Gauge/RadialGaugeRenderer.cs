#region usings
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Text;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;

#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// renders initial javascript for the control
    /// </summary>
#if MOBILE
	public class RadialGaugeRenderer : MobileRendererBase
#else
    public class RadialGaugeRenderer : RendererBase
#endif
    {
        #region Members
        private IHtmlHelper _helper;
        private RadialGaugeModel _model;
        #endregion

        /// <summary>
        /// Default constructor
        /// </summary>
        public RadialGaugeRenderer(HtmlHelper helper)
            : base(helper)
        {
        }

        /// <summary>
        /// RadialGauge renderer constructor
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
        public RadialGaugeRenderer(IHtmlHelper helper, RadialGaugeModel model)
            : base(helper, model)
        {
            this._helper = helper;
            this._model = model;
        }

#if MOBILE
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "igradialgauge";
			}
		}

		/// <summary>
		/// This is called after the the element has been added to string builder
		/// </summary>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			AddLegends(builder);
		}
#else
        /// <summary>
        /// renders initialization code which is comprised of the container element, with the ID equal to that of the model ID, followed by
        /// a script block with the jQuery UI widget initialization code
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        public string Render(bool useExistingElement = false)
        {
            string id = this._model.ID;
            if (string.IsNullOrEmpty(id))
            {
                id = this._helper.GenerateSequentialID("RadialGauge");
            }
            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", id);
                tagBuilder.MergeAttributes(this._model.HtmlAttributes);
                StringWriter writer = new StringWriter();
                tagBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
                builder.Append(writer);
            }

            builder.Append("\r\n");
            builder.Append("<script Type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(id);
            builder.Append("').igRadialGauge(");
            builder.Append(this._model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");
#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return builder.ToString();
        }
#endif

        #region Public Properties
        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get
            {
                return "igRadialGauge";
            }
        }
        #endregion
    }

}