#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ZoombarRenderer
	/// <summary>
	/// Javascript definition renderer for the igZoombar control
	/// </summary>
	public class ZoombarRenderer : RendererBase
	{
		#region Members
		private HtmlHelper helper;
		private ZoombarModel model;
		#endregion //Members

		#region Constructors
		/// <summary>
        /// Initializes a new instance of the <see cref="ZoombarRenderer"/> class.
        /// </summary>
        /// <param name="helper">The html helper.</param>
        /// <param name="zoombarModel">The zoombar model.</param>
        public ZoombarRenderer(HtmlHelper helper, ZoombarModel zoombarModel)
        {
            if (zoombarModel == null)
				throw new ArgumentNullException("zoombarModel");

            this.helper = helper;
			this.model = zoombarModel;
        }
		#endregion //Constructors

		#region Public Methods
		/// <summary>
		/// Renders this zoombar model instance.
		/// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
		/// <returns>igZoombar string</returns>
        public string Render(bool useExistingElement = false)
		{
			if (string.IsNullOrEmpty(this.model.ID))
			{
				this.model.ID = this.helper.GenerateSequentialID("Zoombar");
			}
			if (!this.model.Target.StartsWith("#"))
			{
				this.model.Target = this.model.Target.Insert(0, "#");
			}

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", this.model.ID);
                tagBuilder.MergeAttributes(this.model.HtmlAttributes);
                builder.Append(tagBuilder.ToString(TagRenderMode.Normal));
            }

            builder.Append("\r\n");
			builder.Append("<script type=\"text/javascript\">");
			builder.Append(this.StartString());
			builder.Append("$('#");
			builder.Append(this.model.ID);
            builder.Append("').igZoombar(");
			builder.Append(this.model.ToJson());
			builder.Append(");");
			builder.Append(this.EndString());
			builder.Append("</script>");

#if TRIAL
            builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return builder.ToString();
		}
		#endregion //Public Methods

		#region Public Properties
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return "igZoombar"; }
		}
		#endregion //Public Properties
	}
	#endregion //ZoombarRenderer
}