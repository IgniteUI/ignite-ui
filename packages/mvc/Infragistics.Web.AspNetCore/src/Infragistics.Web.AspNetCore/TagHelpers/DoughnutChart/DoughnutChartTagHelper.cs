using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.DoughnutChart
{
    [HtmlTargetElement(Constants.DoughnutChartTagHelper.ElementName)]
    [RestrictChildren(Constants.DoughnutChartSeriesTagHelper.ElementName)]
    public class DoughnutChartTagHelper : DoughnutChartModel
    {
        public DoughnutChartTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {

        }

        private string _dataBinding;

        /// <summary>
        /// Event which is raised before data binding.<br></br>
        /// Return false in order to cancel data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.DataBindingEventAttributeName)]
        public string DataBinding
        {
            get
            {
                return _dataBinding;
            }
            set
            {
                _dataBinding = value;
                ClientEvents.Add(DoughnutChartClientEvents.DataBinding, _dataBinding);
            }
        }

        private string _dataBound;

        /// <summary>
        /// Event which is raised after data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.data to obtain reference to array actual data which is displayed by chart.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.DataBoundEventAttributeName)]
        public string DataBound
        {
            get
            {
                return _dataBound;
            }
            set
            {
                _dataBound = value;
                ClientEvents.Add(DoughnutChartClientEvents.DataBound, _dataBound);
            }
        }

        private string _tooltipShowing;

        /// <summary>
        /// Event fired when the mouse has hovered on a series and the tooltip is about to show. 
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.			
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.TooltipShowingEventAttributeName)]
        public string TooltipShowing
        {
            get
            {
                return _tooltipShowing;
            }
            set
            {
                _tooltipShowing = value;
                ClientEvents.Add(DoughnutChartClientEvents.TooltipShowing, _tooltipShowing);
            }
        }

        private string _tooltipShown;

        /// <summary>
        /// Event fired after a tooltip is shown.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.TooltipShownEventAttributeName)]
        public string TooltipShown
        {
            get
            {
                return _tooltipShown;
            }
            set
            {
                _tooltipShown = value;
                ClientEvents.Add(DoughnutChartClientEvents.TooltipShown, _tooltipShown);
            }
        }

        private string _tooltipHiding;

        /// <summary>
        /// Event fired when the mouse has left a series and the tooltip is about to hide.
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.TooltipHidingEventAttributeName)]
        public string TooltipHiding
        {
            get
            {
                return _tooltipHiding;
            }
            set
            {
                _tooltipHiding = value;
                ClientEvents.Add(DoughnutChartClientEvents.TooltipHiding, _tooltipHiding);
            }
        }

        private string _tooltipHidden;

        /// <summary>
        /// Event fired after a tooltip is hidden. 
        /// Function takes arguments evt and ui.
        /// Use ui.element to get reference to tooltip DOM element.
        /// Use ui.item to get reference to current series item object.
        /// Use ui.chart to get reference to chart object.
        /// Use ui.series to get reference to current series object.
        /// Use ui.actualItemBrush to get item brush.
        /// Use ui.actualSeriesBrush to get series brush.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.TooltipHiddenEventAttributeName)]
        public string TooltipHidden
        {
            get
            {
                return _tooltipHidden;
            }
            set
            {
                _tooltipHidden = value;
                ClientEvents.Add(DoughnutChartClientEvents.TooltipHidden, _tooltipHidden);
            }
        }

        private string _browserNotSupported;

        /// <summary>
        /// Event fired when the control is displayed on a non HTML5 compliant browser.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.BrowserNotSupportedEventAttributeName)]
        public string BrowserNotSupported
        {
            get
            {
                return _browserNotSupported;
            }
            set
            {
                _browserNotSupported = value;
                ClientEvents.Add(DoughnutChartClientEvents.BrowserNotSupported, _browserNotSupported);
            }
        }

        private string _sliceClick;

        /// <summary>
        /// Raised when the slice is clicked.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.SliceClickEventAttributeName)]
        public string SliceClick
        {
            get
            {
                return _sliceClick;
            }
            set
            {
                _sliceClick = value;
                ClientEvents.Add(DoughnutChartClientEvents.SliceClick, _sliceClick);
            }
        }

        private string _holeDimensionsChanged;

        /// <summary>
        /// Raised when the dimensions (center point or radius) of the doughnut hole change.
        /// </summary>
        [HtmlAttributeName(Constants.DoughnutChartTagHelper.HoleDimensionsChangedEventAttributeName)]
        public string HoleDimensionsChanged
        {
            get
            {
                return _holeDimensionsChanged;
            }
            set
            {
                _holeDimensionsChanged = value;
                ClientEvents.Add(DoughnutChartClientEvents.HoleDimensionsChanged, _holeDimensionsChanged);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();
            context.Items.Add<DoughnutChartTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            this.DataBind();
            var renderer = new DoughnutChartRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
