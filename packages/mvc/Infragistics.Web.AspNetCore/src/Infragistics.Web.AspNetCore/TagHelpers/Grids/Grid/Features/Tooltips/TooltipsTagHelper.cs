using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Tooltips
{
    [HtmlTargetElement(Constants.TooltipsTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [HtmlTargetElement(Constants.TooltipsTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.TooltipsColumnSettings.ElementName)]
    public class TooltipsTagHelper : GridTooltips
    {
        #region Event Mappings
        private string _tooltipShowing;

        /// <summary>
        /// Event fired when the mouse has hovered on an element long enough to display a tooltip.
        /// Use args.owner to get a reference to the widget.
        /// Use args.tooltip to get or set the string to be displayed.
        /// Use args.value to get the value of the cell the tooltip is displayed for.
        /// Use args.element to get a reference to the cell the tooltip is displayed for.
        /// Use args.index to get the row index of the cell the tooltip is displayed for.
        /// Use args.columnKey to get the column key of the cell the tooltip is displayed for.
        /// Use args.columnIndex to get the column index of the cell the tooltip is displayed for.
        /// </summary>
        [HtmlAttributeName(Constants.TooltipsTagHelper.TooltipShowingEventAttributeName)]
        public string TooltipShowing
        {
            get
            {
                return _tooltipShowing;
            }
            set
            {
                _tooltipShowing = value;
                ClientEvents.Add(GridTooltipsClientEvents.TooltipShowing, _tooltipShowing);
            }
        }
        private string _tooltipShown;

        /// <summary>
        /// Event fired after a tooltip is shown.
        /// Use args.owner to get a reference to the widget.
        ///	Use args.tooltip to get the string displayed in the tooltip.
        ///	Use args.value to get the value of the cell the tooltip is displayed for.
        ///	Use args.element to get a reference to the cell the tooltip is displayed for.
        ///	Use args.index to get the row index of the cell the tooltip is displayed for.
        ///	Use args.columnKey to get the column key of the cell the tooltip is displayed for.
        ///	Use args.columnIndex to get the column index of the cell the tooltip is displayed for.
        /// </summary>
        [HtmlAttributeName(Constants.TooltipsTagHelper.TooltipShownEventAttributeName)]
        public string TooltipShown
        {
            get
            {
                return _tooltipShown;
            }
            set
            {
                _tooltipShown = value;
                ClientEvents.Add(GridTooltipsClientEvents.TooltipShown, _tooltipShown);
            }
        }
        private string _tooltipHiding;

        /// <summary>
        /// Event fired when the mouse has left an element and the tooltip is about to hide.
        ///	Use args.owner to get a reference to the widget.
        ///	Use args.tooltip to get the string displayed in the tooltip.
        ///	Use args.value to get the value of the cell the tooltip is displayed for.
        ///	Use args.element to get a reference to the cell the tooltip is displayed for.
        ///	Use args.index to get the row index of the cell the tooltip is displayed for.
        ///	Use args.columnKey to get the column key of the cell the tooltip is displayed for.
        ///	Use args.columnIndex to get the column index of the cell the tooltip is displayed for.
        /// </summary>
        [HtmlAttributeName(Constants.TooltipsTagHelper.TooltipHidingEventAttributeName)]
        public string TooltipHiding
        {
            get
            {
                return _tooltipHiding;
            }
            set
            {
                _tooltipHiding = value;
                ClientEvents.Add(GridTooltipsClientEvents.TooltipHiding, _tooltipHiding);
            }
        }
        private string _tooltipHidden;

        /// <summary>
        /// Event fired after a tooltip is hidden.
        ///	Use args.owner to get a reference to the widget.
        ///	Use args.tooltip to get the string displayed in the tooltip.
        ///	Use args.value to get the value of the cell the tooltip was displayed for.
        ///	Use args.element to get a reference to the cell the tooltip was displayed for.
        ///	Use args.index to get the row index of the cell the tooltip was displayed for.
        ///	Use args.columnKey to get the column key of the cell the tooltip was displayed for.
        ///	Use args.columnIndex to get the column index of the cell the tooltip was displayed for.
        /// </summary>
        [HtmlAttributeName(Constants.TooltipsTagHelper.TooltipHiddenEventAttributeName)]
        public string TooltipHidden
        {
            get
            {
                return _tooltipHidden;
            }
            set
            {
                _tooltipHidden = value;
                ClientEvents.Add(GridTooltipsClientEvents.TooltipHidden, _tooltipHidden);
            }
        }
        #endregion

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

            context.Items.Add<TooltipsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
