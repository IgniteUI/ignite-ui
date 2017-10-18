using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.ColumnFixing
{
    [HtmlTargetElement(Constants.ColumnFixingTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ColumnFixingTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnFixingColumnSettingsTagHelper.ElementName)]
    public class ColumnFixingTagHelper : GridColumnFixing
    {
        #region Event Mappings
        private string _columnFixing;

        /// <summary>
        /// Event which is fired when column fixing operation is initiated.
        /// Use args.columnKey to get the column key of the column to be fixed.
        /// Use args.columnIndex to get the column index of the column to be fixed.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnFixingTagHelper.ColumnFixingEventAttributeName)]
        public string ColumnFixing
        {
            get
            {
                return _columnFixing;
            }
            set
            {
                _columnFixing = value;
                ClientEvents.Add(ColumnFixingClientEvents.ColumnFixing, _columnFixing);
            }
        }

        private string _columnFixed;

        /// <summary>
        /// Event which is fired when column fixing operation is finished.
        /// Use args.columnKey to get the column key of the fixed column.
        /// Use args.columnIndex to get the column index of the fixed column.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnFixingTagHelper.ColumnFixedEventAttributeName)]
        public string ColumnFixed
        {
            get
            {
                return _columnFixed;
            }
            set
            {
                _columnFixed = value;
                ClientEvents.Add(ColumnFixingClientEvents.ColumnFixed, _columnFixed);
            }
        }

        private string _columnUnfixing;

        /// <summary>
        /// Event which is fired when column unfixing operation is initiated.
        /// Use args.columnKey to get the column key of the column to be unfixed.
        /// Use args.columnIndex to get the column index of the column to be unfixed.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnFixingTagHelper.ColumnUnfixingEventAttributeName)]
        public string ColumnUnfixing
        {
            get
            {
                return _columnUnfixing;
            }
            set
            {
                _columnUnfixing = value;
                ClientEvents.Add(ColumnFixingClientEvents.ColumnUnfixing, _columnUnfixing);
            }
        }

        private string _columnUnfixed;

        /// <summary>
        /// Event which is fired when column unfixing operation is done.
        /// Use args.columnKey to get the column key of the unfixed column.
        /// Use args.columnIndex to get the column index of the unfixed column.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnFixingTagHelper.ColumnUnfixedEventAttributeName)]
        public string ColumnUnfixed
        {
            get
            {
                return _columnUnfixed;
            }
            set
            {
                _columnUnfixed = value;
                ClientEvents.Add(ColumnFixingClientEvents.ColumnUnfixed, _columnUnfixed);
            }
        }

        private string _columnFixingRefused;

        /// <summary>
        /// Event which is fired when column fixing operation is initiated but sum of the width of the fixed columns container and width of the column to be fixed exceeds the grid width.
        /// Use args.columnKey to get the column key of the column to be fixed.
        /// Use args.columnIndex to get the column index of the column to be fixed.
        /// Use args.owner to get a reference to the widget.
        /// </summary>
        [HtmlAttributeName(Constants.ColumnFixingTagHelper.ColumnFixingRefusedEventAttributeName)]
        public string ColumnFixingRefused
        {
            get
            {
                return _columnFixingRefused;
            }
            set
            {
                _columnFixingRefused = value;
                ClientEvents.Add(ColumnFixingClientEvents.ColumnFixingRefused, _columnFixingRefused);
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

            context.Items.Add<ColumnFixingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
