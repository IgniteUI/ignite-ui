using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Responsive
{
    [HtmlTargetElement(Constants.ResponsiveTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ResponsiveTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.ResponsiveColumnSettingsTagHelper.ElementName,
        Constants.ResponsiveModesTagHelper.ElementName,
        Constants.ColumnWidthsTagHelper.ElementName,
        Constants.SingleColumnTemplateTagHelper.ElementName)]
    public class ResponsiveTagHelper : GridResponsive
    {
        #region Event Mappings
        private string _responsiveColumnHiding;

        /// <summary>
        /// Event fired before a hiding operation is executed on a collection of columns.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridResponsive widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.columnIndex to get the hidden column index. Has a value only if the column's key is a number.
        /// Use ui.columnKey to get the hidden column key. Has a value only if the column's key is a string.
        /// </summary>
        [HtmlAttributeName(Constants.ResponsiveTagHelper.ResponsiveColumnHidingEventAttributeName)]
        public string ResponsiveColumnHiding
        {
            get
            {
                return _responsiveColumnHiding;
            }
            set
            {
                _responsiveColumnHiding = value;
                ClientEvents.Add(GridResponsiveClientEvents.ResponsiveColumnHiding, _responsiveColumnHiding);
            }
        }

        private string _responsiveColumnHidden;

        /// <summary>
        /// Event fired after a hiding operation is executed on the collection of columns.
        ///	The handler function takes arguments evt and ui.
        ///	Use ui.owner to get the reference to the igGridResponsive widget.
        ///	Use ui.owner.grid to get the reference to the igGrid widget.
        ///	Use ui.columnIndex to get the hidden column index. Has a value only if the column's key is a number.
        ///	Use ui.columnKey to get the hidden column key. Has a value only if the column's key is a string.
        /// </summary>
        [HtmlAttributeName(Constants.ResponsiveTagHelper.ResponsiveColumnHiddenEventAttributeName)]
        public string ResponsiveColumnHidden
        {
            get
            {
                return _responsiveColumnHidden;
            }
            set
            {
                _responsiveColumnHidden = value;
                ClientEvents.Add(GridResponsiveClientEvents.responsiveColumnHidden, _responsiveColumnHidden);
            }
        }

        private string _responsiveColumnShowing;

        /// <summary>
        /// Event fired before a showing operation is executed on a collection of columns.
        ///	The handler function takes arguments evt and ui.
        ///	Use ui.owner to get the reference to the igGridResponsive widget.
        ///	Use ui.owner.grid to get the reference to the igGrid widget.
        ///	Use ui.columnIndex to get the shown column index. Has a value only if the column's key is a number.
        ///	Use ui.columnKey to get the shown column key. Has a value only if the column's key is a string.
        /// </summary>
        [HtmlAttributeName(Constants.ResponsiveTagHelper.ResponsiveColumnShowingEventAttributeName)]
        public string ResponsiveColumnShowing
        {
            get
            {
                return _responsiveColumnShowing;
            }
            set
            {
                _responsiveColumnShowing = value;
                ClientEvents.Add(GridResponsiveClientEvents.responsiveColumnShowing, _responsiveColumnShowing);
            }
        }

        private string _responsiveColumnShown;

        /// <summary>
        /// Event fired after a showing operation is executed on the collection of columns.
        ///	The handler function takes arguments evt and ui.
        ///	Use ui.owner to get the reference to the igGridResponsive widget.
        ///	Use ui.owner.grid to get the reference to the igGrid widget.
        ///	Use ui.columnIndex to get the shown column index. Has a value only if the column's key is a number.
        ///	Use ui.columnKey to get the shown column key. Has a value only if the column's key is a string.
        /// </summary>
        [HtmlAttributeName(Constants.ResponsiveTagHelper.ResponsiveColumnShownEventAttributeName)]
        public string ResponsiveColumnShown
        {
            get
            {
                return _responsiveColumnShown;
            }
            set
            {
                _responsiveColumnShown = value;
                ClientEvents.Add(GridResponsiveClientEvents.responsiveColumnShown, _responsiveColumnShown);
            }
        }

        private string _responsiveModeChanged;

        /// <summary> Event which is fired when the widget detects an environment change.
        ///	The handler function takes arguments evt and ui.
        ///	Use ui.owner to get the reference to the igGridResponsive widget.
        ///	Use ui.owner.grid to get the reference to the igGrid widget.
        ///	Use ui.previousMode to get the previously assumed mode.
        ///	Use ui.mode to get the newly assumed mode.
        /// </summary>
        [HtmlAttributeName(Constants.ResponsiveTagHelper.ResponsiveModeChangedEventAttributeName)]
        public string ResponsiveModeChanged
        {
            get
            {
                return _responsiveModeChanged;
            }
            set
            {
                _responsiveModeChanged = value;
                ClientEvents.Add(GridResponsiveClientEvents.responsiveModeChanged, _responsiveModeChanged);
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

            context.Items.Add<GridResponsive>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
