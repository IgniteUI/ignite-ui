using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid
{
    [HtmlTargetElement(Constants.TreeGridTagHelper.ElementName)]
    [RestrictChildren(Grid.Constants.ColumnsTagHelper.ElementName,
        Constants.TreeGridDataSourceSettingsTagHelper.ElementName,
        TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    public class TreeGridTagHelper : TreeGridModel
    {
        public TreeGridTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        #region Event Mappings

        private string _rowExpanding;

        /// <summary>
        /// Event which is fired when a treegrid row(for the most parent layout) is about to be expanded.
        /// Return false in order to cancel row expanding.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element(for the most parent layout) that should be expanded(jQuery representation).
        /// Use args.fixedRow to access a (top most parent)fixed row element that is about to expanded(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataLevel to access the databound level of the topmost treegrid row to be expanded.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.RowExpandingEventAttributeName)]
        public string RowExpanding
        {
            get
            {
                return _rowExpanding;
            }
            set
            {
                _rowExpanding = value;
                ClientEvents.Add(TreeGridClientEvents.RowExpanding, _rowExpanding);
            }
        }

        private string _rowExpanded;

        /// <summary>
        /// Event which is fired after a treegrid row(for the most parent layout) is expanded.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element(for the most parent layout) that was expanded(jQuery representation).
        /// Use args.fixedRow to access a (top most parent)fixed row element that was expanded(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataBoundDepth to access the databound level of the topmost treegrid row that was expanded.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.RowExpandedEventAttributeName)]
        public string RowExpanded
        {
            get
            {
                return _rowExpanded;
            }
            set
            {
                _rowExpanded = value;
                ClientEvents.Add(TreeGridClientEvents.RowExpanded, _rowExpanded);
            }
        }

        private string _rowCollapsing;

        /// <summary>
        /// Event which is fired when a treegrid row(for the most parent layout) is about to be collapsed.
        /// Return false in order to cancel row collapsing.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element(for the most parent layout) that should be collapsed(jQuery representation).
        /// Use args.fixedRow to access a (top most parent fixed)row element that is going to be collapsed(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataBoundDepth to access the databound level of the topmost treegrid row to be collapsed.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.RowCollapsingEventAttributeName)]
        public string RowCollapsing
        {
            get
            {
                return _rowCollapsing;
            }
            set
            {
                _rowCollapsing = value;
                ClientEvents.Add(TreeGridClientEvents.RowCollapsing, _rowCollapsing);
            }
        }

        private string _rowCollapsed;

        /// <summary>
        /// Event which is fired after a treegrid row(for the most parent layout) is collapsed.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element(for the most parent layout) that was collapsed(jQuery representation).
        /// Use args.fixedRow to access a (top most parent fixed)row element that was collapsed(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataBoundDepth to access the databound depth level of the topmost treegrid row that was collapsed.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.RowCollapsedEventAttributeName)]
        public string RowCollapsed
        {
            get
            {
                return _rowCollapsed;
            }
            set
            {
                _rowCollapsed = value;
                ClientEvents.Add(TreeGridClientEvents.RowCollapsed, _rowCollapsed);
            }
        }

        private string _childRowExpanding;

        /// <summary>
        /// Event which is fired when a child treegrid row is about to be shown.
        /// Return false in order to cancel child row expanding.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element that should be shown(jQuery representation).
        /// Use args.fixedRow to access a fixed row element that should be shown(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataBoundDepth to access the databound depth level of the treegrid row.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.ChildRowExpandingEventAttributeName)]
        public string ChildRowExpanding
        {
            get
            {
                return _childRowExpanding;
            }
            set
            {
                _childRowExpanding = value;
                ClientEvents.Add(TreeGridClientEvents.ChildRowExpanding, _childRowExpanding);
            }
        }

        private string _childRowExpanded;

        /// <summary>
        /// Event which is fired after a child treegrid row is shown.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element that is shown(jQuery representation).
        /// Use args.fixedRow to access a fixed row element that is shown(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataBoundDepth to access the databound depth level of the treegrid row.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.ChildRowExpandedEventAttributeName)]
        public string ChildRowExpanded
        {
            get
            {
                return _childRowExpanded;
            }
            set
            {
                _childRowExpanded = value;
                ClientEvents.Add(TreeGridClientEvents.ChildRowExpanded, _childRowExpanded);
            }
        }

        private string _childRowCollapsing;

        /// <summary>
        /// Event which is fired when a child treegrid row is about to be hidden.
        /// Return false in order to cancel child row collapsing.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element that should be hidden(jQuery representation).
        /// Use args.fixedRow to access a fixed row element that should be hidden(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataBoundDepth to access the databound depth level of the treegrid row.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.ChildRowCollapsingEventAttributeName)]
        public string ChildRowCollapsing
        {
            get
            {
                return _childRowCollapsing;
            }
            set
            {
                _childRowCollapsing = value;
                ClientEvents.Add(TreeGridClientEvents.ChildRowCollapsing, _childRowCollapsing);
            }
        }

        private string _childRowCollapsed;

        /// <summary>
        /// Event which is fired after a child treegrid row is hidden.
        /// Use args.owner to access the treegrid object.
        /// Use args.row to access a row element that is hidden(jQuery representation).
        /// Use args.fixedRow to access a fixed row element that is hidden(jQuery representation). If there aren't fixed columns it is undefined.
        /// Use args.dataBoundDepth to access the databound depth level of the treegrid row.
        /// </summary>
        [HtmlAttributeName(Constants.TreeGridTagHelper.ChildRowCollapsedEventAttributeName)]
        public string ChilRowCollapsed
        {
            get
            {
                return _childRowCollapsed;
            }
            set
            {
                _childRowCollapsed = value;
                ClientEvents.Add(TreeGridClientEvents.ChildRowCollapsed, _childRowCollapsed);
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

            this.ContextualizeViewContext();

            context.Items.Add<TreeGridModel>(this);
            context.Items.Add<GridModel>(this);

            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new TreeGridRenderer(this.HtmlHelper, this);
            this.DataBind();

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
