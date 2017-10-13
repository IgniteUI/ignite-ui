#region usings
using System;
using System.Collections.Generic;
using System.Text;

using Microsoft.AspNetCore.Mvc;

using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;
#endregion //usings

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
	public class SparklineRenderer : MobileRendererBase
#else
    public class SparklineRenderer : RendererBase
#endif
    {
        #region Members

        private IHtmlHelper _helper;
        private SparklineModel _model;

        #endregion

        /// <summary>
        /// Default constructor
        /// </summary>
		public SparklineRenderer(HtmlHelper helper)
            : base(helper)
        {

        }

        /// <summary>
        /// chart renderer constructur
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
		public SparklineRenderer(IHtmlHelper helper, SparklineModel model)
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
				return "igdatachart";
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
            if (string.IsNullOrEmpty(this._model.ID))
            {
                this._model.ID = this._helper.GenerateSequentialID("Sparkline");
            }

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", this._model.ID);
                tagBuilder.MergeAttributes(this._model.HtmlAttributes);
                StringWriter writer = new StringWriter();
                tagBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
                builder.Append(writer);
            }

            builder.Append("\r\n");
            builder.Append("<script Type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(this._model.ID);

            builder.Append("').igSparkline(");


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
                return "igSparkline";
            }
        }

        #endregion //Public Properties

    }
}