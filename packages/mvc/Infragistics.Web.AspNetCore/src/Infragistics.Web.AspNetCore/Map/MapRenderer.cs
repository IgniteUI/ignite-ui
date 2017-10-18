#region usings
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
//using System.Linq;
using System.Text;

using Microsoft.AspNetCore.Mvc;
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
	public class MapRenderer : MobileRendererBase
#else
    public class MapRenderer : RendererBase
#endif
    {
        #region Members

        private IHtmlHelper _helper;
        private MapModel _model;

        #endregion

        /// <summary>
        /// Default constructor
        /// </summary>
		public MapRenderer(IHtmlHelper helper)
            : base(helper)
        {

        }

        /// <summary>
        /// chart renderer constructur
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
		public MapRenderer(IHtmlHelper helper, MapModel model)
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
				return "igmap";
			}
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
                this._model.ID = this._helper.GenerateSequentialID("Map");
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

            //AddLegends(builder);
            builder.Append("\r\n");
            builder.Append("<script Type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(this._model.ID);

            builder.Append("').igMap(");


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

        /// <summary>
        /// 
        /// </summary>
		public override string Resource
        {
            get { return "igMap"; }
        }
    }
}