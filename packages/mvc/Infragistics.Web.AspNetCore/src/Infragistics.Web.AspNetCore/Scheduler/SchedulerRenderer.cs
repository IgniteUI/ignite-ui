#region using
using System;
using System.IO;
using System.Text;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
#endregion

namespace Infragistics.Web.Mvc
{
    internal class SchedulerRenderer : RendererBase
    {
		#region Members
		private IHtmlHelper _helper;
		#endregion

		#region Constructor
		/// <summary>
		/// Constructor for SchedulerRenderer
		/// </summary>
		/// <param name="helper"></param>
		/// <param name="model"></param>
		public SchedulerRenderer(IHtmlHelper helper, SchedulerModel model) : base(helper)
		{
            if (model == null)
                throw new ArgumentNullException("model");

            this._helper = helper;
            this.Model = model;
        }
		#endregion

		/// <summary>
		/// Reference to the Scheduler model.
		/// </summary>
		public SchedulerModel Model { get; set; }

        #region Render
        /// <summary>
        /// Renders the igScheduler
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> it will render on the existing element with the corresponding ID instead of creating a new element with the ID </param>
        /// <returns></returns>
        public HtmlString Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this.Model.ID))
            {
                this.Model.ID = this._helper.GenerateSequentialID("Scheduler");
            }

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", this.Model.ID);
                tagBuilder.MergeAttributes(this.Model.HtmlAttributes);
				StringWriter writer = new StringWriter();
				tagBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
				builder.Append(writer);
			}

            builder.Append("\r\n");
            builder.Append("<script type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(this.Model.ID);
            builder.Append("').igScheduler(");
            builder.Append(this.Model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");

#if TRIAL
            builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return new HtmlString(builder.ToString());
		}
        #endregion

        #region Public Properties
        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get { return "igScheduler"; }
        }
        #endregion
    }
}