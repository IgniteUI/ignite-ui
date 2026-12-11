#region usings
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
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
	public class DataChartRenderer : MobileRendererBase
#else
    public class DataChartRenderer: RendererBase
#endif
    {
        #region Members

        private IHtmlHelper _helper;
        private DataChartModel _model;

        #endregion

        /// <summary>
        /// Default constructor
        /// </summary>
		public DataChartRenderer(IHtmlHelper helper)
			: base(helper)
		{
            this._helper = helper;
        }

        /// <summary>
        /// chart renderer constructur
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
		public DataChartRenderer(IHtmlHelper helper, DataChartModel model)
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
                this._model.ID = this._helper.GenerateSequentialID("DataChart");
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

            AddLegends(builder);
            builder.Append("\r\n");
			builder.Append("<script Type=\"text/javascript\">");
			builder.Append(this.StartString());
			builder.Append("$('#");
			builder.Append(this._model.ID);

            builder.Append("').igDataChart(");
             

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

        private void AddLegends(StringBuilder builder) 
        { 
            List<string> legendIds =  new List<string>();
            if (this._model.Legend != null)
            {   
                if(this._model.Legend.ID == null)
                    this._model.Legend.ID = this._helper.GenerateSequentialID("Legend");
                
                legendIds.Add(this._model.Legend.ID);
                builder.Append(RenderLegend(this._model.Legend.ID, this._model.Legend));
            }
            else
            {
                foreach (SeriesModel s in this._model.Series)
                {
                    if (s.Legend != null)
                    {
                        if (s.Legend.ID == null)
                        {
                            s.Legend.ID = this._helper.GenerateSequentialID("Legend");
                        }
                        if (!legendIds.Contains(s.Legend.ID)) 
                        {
                            legendIds.Add(s.Legend.ID);
                            builder.Append(RenderLegend(s.Legend.ID, s.Legend));
                        }
                    }
                }
            }
        
        }

        private string RenderLegend(string id, LegendModel legend)
        {
            TagBuilder tBuilder = new TagBuilder("div");
            tBuilder.MergeAttribute("id", id);
            tBuilder.MergeAttributes(legend.HtmlAttributes);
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
			get
			{
				StringBuilder res = new StringBuilder("igDataChart");

				foreach (SeriesModel series in this._model.Series)
				{
					switch (series.Type)
					{
						case "area":
						case "splineArea":
						case "bar":
						case "column":
						case "line":
						case "spline":
						case "stepLine":
                        case "stepArea":
						case "waterfall":
							if (res.ToString().IndexOf(".Category") == -1)
								res.Append(".Category");
							break;
						case "rangeArea":
						case "rangeColumn":
							if (res.ToString().IndexOf(".RangeCategory") == -1)
								res.Append(".RangeCategory");
							break;
 						case "financialPrice":
                        case "financial":
 						case "polarLine":
						case "polarArea":
						case "polarSpline":
						case "polarSplineArea":
						case "polarScatter":
							if (res.ToString().IndexOf(".Polar") == -1)
								res.Append(".Polar");
							break;
 						case "radialColumn":
						case "radialLine":
						case "radialPie":
							if (res.ToString().IndexOf(".Radial") == -1)
								res.Append(".Radial");
							break;
 						case "scatter":
						case "scatterLine":
						case "scatterSpline":
                        case "bubble":
							if (res.ToString().IndexOf(".Scatter") == -1)
								res.Append(".Scatter");
							break;
			            case "stackedColumn":
			            case "stacked100Column":
			            case "stackedArea":
			            case "stacked100Area":
			            case "stackedBar":
			            case "stacked100Bar":
			            case "stackedLine":
			            case "stacked100Line":
			            case "stackedSpline":
			            case "stacked100Spline":
			            case "stackedSplineArea":
			            case "stacked100SplineArea":
			            case "stackedFragment":
                            if (res.ToString().IndexOf(".Stacked") == -1)
                                res.Append(".Stacked");
                            break;
                        case "bollingerBandsOverlay":
                        case "priceChannelOverlay":
                            if (res.ToString().IndexOf(".Financial") == -1)
                                res.Append(".Financial");
                            break;
					}

                    if (series.Type != null && series.Type.EndsWith("Indicator"))
                    {
                        if (res.ToString().IndexOf(".Financial") == -1)
                            res.Append(".Financial");
                    }
				}

                
				return res.ToString();
			}
		}

		#endregion //Public Properties

	}
}