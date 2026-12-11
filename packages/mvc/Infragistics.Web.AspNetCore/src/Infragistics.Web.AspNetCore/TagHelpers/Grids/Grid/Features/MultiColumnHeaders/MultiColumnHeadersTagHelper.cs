using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.MultiColumnHeaders
{
    [HtmlTargetElement(Constants.MultiColumnHeadersTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MultiColumnHeadersTagHelper.ElementName,
        ParentTag = TreeGrid.Features.Constants.TreeGridFeaturesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class MultiColumnHeadersTagHelper : GridMultiColumnHeaders
    {
        #region Event Mappings
        private string _groupCollapsing;

        /// <summary>
        /// Event fired before a group collapsing operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is collapsing.
        /// Use ui.element to get a reference to the jQuery object for the column being collapsing (th).
        /// </summary>
        [HtmlAttributeName(Constants.MultiColumnHeadersTagHelper.GroupCollapsingEventAttributeName)]
        public string GroupCollapsing
        {
            get
            {
                return _groupCollapsing;
            }
            set
            {
                _groupCollapsing = value;
                ClientEvents.Add(GridMultiColumnHeadersClientEvents.GroupCollapsing, _groupCollapsing);
            }
        }

        private string _groupCollapsed;

        /// <summary>
        /// Event fired after the group collapsing has been executed and results are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is collapsed.
        /// Use ui.element to get a reference to the jQuery object for the column being collapsed (th).
        /// </summary>
        [HtmlAttributeName(Constants.MultiColumnHeadersTagHelper.GroupCollapsedEventAttributeName)]
        public string GroupCollapsed
        {
            get
            {
                return _groupCollapsed;
            }
            set
            {
                _groupCollapsed = value;
                ClientEvents.Add(GridMultiColumnHeadersClientEvents.GroupCollapsed, _groupCollapsed);
            }
        }

        private string _groupExpanding;

        /// <summary>
        /// Event fired before a group expanding operation is executed.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is expanding.
        /// Use ui.element to get a reference to the jQuery object for the column being expanded (th).
        /// </summary>
        [HtmlAttributeName(Constants.MultiColumnHeadersTagHelper.GroupExpandingEventAttributeName)]
        public string GroupExpanding
        {
            get
            {
                return _groupExpanding;
            }
            set
            {
                _groupExpanding = value;
                ClientEvents.Add(GridMultiColumnHeadersClientEvents.GroupExpanding, _groupExpanding);
            }
        }

        private string _groupExpanded;

        /// <summary>
        /// Event fired after the group expanding has been executed and results are rendered.
        /// The handler function takes arguments evt and ui.
        /// Use ui.owner to get the reference to the igGridMultiColumnHeaders widget.
        /// Use ui.owner.grid to get the reference to the igGrid widget.
        /// Use ui.column to get the column object for the current group that is expanded.
        /// Use ui.element to get a reference to the jQuery object for the column being expanded (th).
        /// </summary>
        [HtmlAttributeName(Constants.MultiColumnHeadersTagHelper.GroupExpandedEventAttributeName)]
        public string GroupExpanded
        {
            get
            {
                return _groupExpanded;
            }
            set
            {
                _groupExpanded = value;
                ClientEvents.Add(GridMultiColumnHeadersClientEvents.GroupExpanded, _groupExpanded);
            }
        }
        #endregion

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

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
