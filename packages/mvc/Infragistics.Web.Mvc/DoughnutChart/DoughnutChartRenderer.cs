using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Text;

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
    public class DoughnutChartRenderer: MobileRendererBase
#else
    public class DoughnutChartRenderer : RendererBase
#endif
    {
        #region Members

        private HtmlHelper _helper;
        private DoughnutChartModel _model;

        #endregion

        /// <summary>
        /// Default constructor
        /// </summary>
        public DoughnutChartRenderer()
            : base()
        {

        }

        /// <summary>
        /// chart renderer constructor
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
        public DoughnutChartRenderer(HtmlHelper helper, DoughnutChartModel model)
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
				return "igdougnutchart";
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
                this._model.ID = this._helper.GenerateSequentialID("DoughnutChart");
            }

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement) 
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", this._model.ID);
                tagBuilder.MergeAttributes(this._model.HtmlAttributes);
                builder.Append(tagBuilder.ToString(TagRenderMode.Normal));
            }

            builder.Append("\r\n");
            builder.Append("<script type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(this._model.ID);

            builder.Append("').igDoughnutChart(");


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
                var retVal = "igDoughnutChart";
                var hasLegend = false;

                if (this._model.Series != null)
                {
                    foreach (var series in this._model.Series)
                    {
                        if(series.Legend != null)
                        {
                            hasLegend = true;
                            break;
                        }
                    }
                }

                if (hasLegend)
                    retVal += ",igChartLegend";

                return retVal;
            }
        }

        #endregion //Public Properties

    }

}