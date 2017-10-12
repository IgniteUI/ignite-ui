using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Renders a pie chart model into the representative JavaScript and JSON.
	/// </summary>
#if MOBILE
    public class PieChartRenderer: MobileRendererBase
#else
	public class PieChartRenderer: RendererBase
#endif
	{
         #region Members

        private IHtmlHelper _helper;
        private PieChartModel _model;

        #endregion

        /// <summary>
        /// Default constructor
        /// </summary>
		public PieChartRenderer(IHtmlHelper helper)
			: base(helper)
		{
            this._helper = helper;
        }

        /// <summary>
        /// chart renderer constructor
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
		public PieChartRenderer(IHtmlHelper helper, PieChartModel model)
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
				return "igpiechart";
			}
		}

		/// <summary>
		/// This is called after the the element has been added to string builder
		/// </summary>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			builder.Append(RenderLegend(this._model.Legend.ID));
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
                this._model.ID = this._helper.GenerateSequentialID("PieChart");
            }

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", this._model.ID);
                tagBuilder.MergeAttributes(this._model.HtmlAttributes);
                StringWriter writer = new StringWriter();
                tagBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);

                // D.G. 21 January 2015 Fixed a bug 212729 [IgPieChart] wrapper doesn't return JavaScript for the control
                // writer should be append to builder insted of returned.
                builder.Append(writer.ToString());
            }

            if (this._model.Legend != null)
            {
                builder.Append(RenderLegend(this._model.Legend.ID));
            }

            builder.Append("\r\n");
			builder.Append("<script Type=\"text/javascript\">");
			builder.Append(this.StartString());
			builder.Append("$('#");
			builder.Append(this._model.ID);

            builder.Append("').igPieChart(");
             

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
        private string RenderLegend(string id)
        {
            TagBuilder tBuilder = new TagBuilder("table");
            tBuilder.MergeAttribute("id", id);
            tBuilder.MergeAttributes(this._model.Legend.HtmlAttributes);
            StringWriter writer = new StringWriter();
            tBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
            return writer.ToString();
        }

        #region Public Properties

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
		{
			get { return "igPieChart"; }
		}

		#endregion //Public Properties

	}
    
}