using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.FunnelChart
{
    [HtmlTargetElement(Constants.FunnelChartTagHelper.ElementName)]
    [RestrictChildren(Constants.FunnelChartLegendTagHelper.ElementName, 
        Constants.SelectedSliceStyleTagHelper.ElementName,
        Constants.UnselectedSliceStyleTagHelper.ElementName)]
    public class FunnelChartTagHelper : FunnelChartModel
    {
        public FunnelChartTagHelper(IHtmlHelper htmlHelper)
            : base(htmlHelper)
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
        [HtmlAttributeName(Constants.FunnelChartTagHelper.DataBindingEventAttributeName)]
        public string DataBinding
        {
            get
            {
                return _dataBinding;
            }
            set
            {
                _dataBinding = value;
                ClientEvents.Add(FunnelChartClientEvents.DataBinding, _dataBinding);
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
        [HtmlAttributeName(Constants.FunnelChartTagHelper.DataBoundEventAttributeName)]
        public string DataBound
        {
            get
            {
                return _dataBound;
            }
            set
            {
                _dataBound = value;
                ClientEvents.Add(FunnelChartClientEvents.DataBound, _dataBound);
            }
        }

        private string _updateTooltip;

        /// <summary>
        /// Event which is raised before tooltip is updated.<br></br>
        /// Return false in order to cancel updating and hide tooltip.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.text to obtain html of tooltip. Value of that member can be modified. If modified value is null or empty string, then current content of tooltip keeps old value.<br></br>
        /// Use ui.item to obtain reference to item. Value of that member can be modified or replaced by custom item.<br></br>
        /// Use ui.x to obtain left position of tooltip in pixels relative to widget. Value of that member can be modified.<br></br>
        /// Use ui.y to obtain top position of tooltip in pixels relative to widget. Value of that member can be modified.<br></br>
        /// Use ui.element to obtain reference to jquery object which represents tooltip. Value of that member can be replaced by custom element.
        /// </summary>
        [HtmlAttributeName(Constants.FunnelChartTagHelper.UpdateTooltipEventAttributeName)]
        public string UpdateTooltip
        {
            get
            {
                return _updateTooltip;
            }
            set
            {
                _updateTooltip = value;
                ClientEvents.Add(FunnelChartClientEvents.UpdateTooltip, _updateTooltip);
            }
        }

        private string _hideTooltip;

        /// <summary>
        /// Event which is raised before tooltip is hidden.<br></br>
        /// Return false in order to cancel hiding and keep tooltip visible.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.item to obtain reference to item.<br></br>
        /// Use ui.element to obtain reference to jquery object which represents tooltip or value of ui.element from last updateTooltip event. Value of that member can be replaced by custom element.
        /// </summary>
        [HtmlAttributeName(Constants.FunnelChartTagHelper.HideTooltipEventAttributeName)]
        public string HideTooltip
        {
            get
            {
                return _hideTooltip;
            }
            set
            {
                _hideTooltip = value;
                ClientEvents.Add(FunnelChartClientEvents.HideTooltip, _hideTooltip);
            }
        }

        private string _sliceClicked;

        /// <summary>
        /// Event which is raised when a slice is clicked.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to chart widget.<br></br>
        /// Use ui.index to obtain index of clicked slice.<br></br>
        /// Use ui.item to obtain reference to clicked slice item.<br></br>
        /// Use ui.selected to check if slice became selected.
        /// </summary>
        [HtmlAttributeName(Constants.FunnelChartTagHelper.SliceClickedEventAttributeName)]
        public string SliceClicked
        {
            get
            {
                return _sliceClicked;
            }
            set
            {
                _sliceClicked = value;
                ClientEvents.Add(FunnelChartClientEvents.SliceClicked, _sliceClicked);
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
            context.Items.Add<FunnelChartTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            this.DataBind();
            var renderer = new FunnelChartRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
