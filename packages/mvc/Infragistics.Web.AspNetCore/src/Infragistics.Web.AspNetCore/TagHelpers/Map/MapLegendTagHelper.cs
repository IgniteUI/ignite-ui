using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.MapLegendTagHelper.ElementName,
        ParentTag = Constants.GeographicContourLineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MapLegendTagHelper.ElementName,
        ParentTag = Constants.GeographicHighDensityScatterTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MapLegendTagHelper.ElementName,
        ParentTag = Constants.GeographicPolylineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MapLegendTagHelper.ElementName,
        ParentTag = Constants.GeographicProportionalSymbolSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MapLegendTagHelper.ElementName,
        ParentTag = Constants.GeographicScatterAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MapLegendTagHelper.ElementName,
        ParentTag = Constants.GeographicShapeSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MapLegendTagHelper.ElementName,
        ParentTag = Constants.GeographicSymbolSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class MapLegendTagHelper : LegendModel
    {
        private string _legendItemMouseLeftButtonDown;

        /// <summary>
        /// Occurs when the left mouse button is pressed while the mouse pointer is over an element of this legend.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.legend to get reference to current legend object.<br></br>
        /// Use ui.chart to get reference to chart owner object.<br></br>
        /// Use ui.series to get reference to current series owner object.<br></br>
        /// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
        /// Use ui.item to get reference to chart item related to event.
        /// </summary>
        [HtmlAttributeName(Constants.MapLegendTagHelper.LegendItemMouseLeftButtonDownEventAttributeName)]
        public string LegendItemMouseLeftButtonDown
        {
            get
            {
                return _legendItemMouseLeftButtonDown;
            }
            set
            {
                _legendItemMouseLeftButtonDown = value;
                ClientEvents.Add(LegendClientEvents.LegendItemMouseLeftButtonDown, _legendItemMouseLeftButtonDown);
            }
        }

        private string _legendItemMouseLeftButtonUp;

        /// <summary>
        /// Occurs when the left mouse button is released while the mouse pointer is over an element of this legend.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.legend to get reference to current legend object.<br></br>
        /// Use ui.chart to get reference to chart owner object.<br></br>
        /// Use ui.series to get reference to current series owner object.<br></br>
        /// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
        /// Use ui.item to get reference to chart item related to event.
        /// </summary>
        [HtmlAttributeName(Constants.MapLegendTagHelper.LegendItemMouseLeftButtonUpEventAttributeName)]
        public string LegendItemMouseLeftButtonUp
        {
            get
            {
                return _legendItemMouseLeftButtonUp;
            }
            set
            {
                _legendItemMouseLeftButtonUp = value;
                ClientEvents.Add(LegendClientEvents.LegendItemMouseLeftButtonUp, _legendItemMouseLeftButtonUp);
            }
        }

        private string _legendItemMouseEnter;

        /// <summary>
        /// Occurs when the left mouse pointer enters an element of this legend.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.legend to get reference to current legend object.<br></br>
        /// Use ui.chart to get reference to chart owner object.<br></br>
        /// Use ui.series to get reference to current series owner object.<br></br>
        /// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
        /// Use ui.item to get reference to chart item related to event.
        /// </summary>
        [HtmlAttributeName(Constants.MapLegendTagHelper.LegendItemMouseEnterEventAttributeName)]
        public string LegendItemMouseEnter
        {
            get
            {
                return _legendItemMouseEnter;
            }
            set
            {
                _legendItemMouseEnter = value;
                ClientEvents.Add(LegendClientEvents.LegendItemMouseEnter, _legendItemMouseEnter);
            }
        }

        private string _legendItemMouseLeave;

        /// <summary>
        /// Occurs when the left mouse pointer leaves an element of this legend.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.legend to get reference to current legend object.<br></br>
        /// Use ui.chart to get reference to chart owner object.<br></br>
        /// Use ui.series to get reference to current series owner object.<br></br>
        /// Use ui.actualItemBrush to get legend item brush.Use ui.actualSeriesBrush to get series owner brush.<br></br>
        /// Use ui.item to get reference to chart item related to event.
        /// </summary>
        [HtmlAttributeName(Constants.MapLegendTagHelper.LegendItemMouseLeaveEventAttributeName)]
        public string LegendItemMouseLeave
        {
            get
            {
                return _legendItemMouseLeave;
            }
            set
            {
                _legendItemMouseLeave = value;
                ClientEvents.Add(LegendClientEvents.LegendItemMouseLeave, _legendItemMouseLeave);
            }
        }

        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

                        this.HtmlAttributes = this.GetCustomAttributes(output);
            context.Items.Get<SeriesModel>().Legend = this;
            output.SuppressOutput();
        }
    }
}
