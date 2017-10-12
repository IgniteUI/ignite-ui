using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid.Features.RowSelectors
{
    [HtmlTargetElement(Constants.TreeGridRowSelectorsTagHelper.ElementName,
        ParentTag = Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Grid.Features.RowSelectors.Constants.DeselectAllForPagingTemplateTagHelper.ElementName,
        Grid.Features.RowSelectors.Constants.SelectAllForPagingTemplateTagHelper.ElementName)]
    public class TreeGridRowSelectorsTagHelper : TreeGridRowSelectors
    {
        #region Event Mappings
        private string _rowSelectorClicked;

        /// <summary>
        /// Event fired after a row selector is clicked. 
        /// Function takes arguments evt and ui.
        /// Use ui.row to get reference to the row the clicked row selector resides in.
        /// Use ui.rowIndex to get the index of the row the clicked row selector resides in.
        /// Use ui.rowKey to get the key of the row the clicked row selector resides in.
        /// Use ui.rowSelector to get reference to the row selector cell.
        /// Use ui.owner to get reference to igRowSelectors.
        /// Use ui.grid to get reference to the igGrid the igRowSelectors are initialized for.
        /// </summary>
        [HtmlAttributeName(Grid.Features.RowSelectors.Constants.GridRowSelectorsTagHelper.RowSelectorClickedEventAttributeName)]
        public string RowSelectorClicked
        {
            get
            {
                return _rowSelectorClicked;
            }
            set
            {
                _rowSelectorClicked = value;
                ClientEvents.Add(GridRowSelectorsClientEvents.RowSelectorClicked, _rowSelectorClicked);
            }
        }

        private string _checkBoxStateChanging;

        /// <summary>
        /// Event fired when a row selector checkbox is changing.
        /// Function takes arguments evt and ui.
        /// Use ui.row to get reference to the row the clicked row selector resides in.
        /// Use ui.rowIndex to get the index of the row the clicked row selector resides in.
        /// Use ui.rowKey to get the key of the row the clicked row selector resides in.
        /// Use ui.rowSelector to get reference to the row selector cell.
        /// Use ui.owner to get reference to igRowSelectors.
        /// Use ui.grid to get reference to the igGrid the igRowSelectors are initialized for.
        /// Use ui.currentState to get the current state of the checkbox ("on","off").
        /// Use ui.newState to get the new state of the checkbox ("on","off").
        /// Use ui.isHeader to check if the header check box is the one being clicked. In this case no row related args are passed.
        /// </summary>
        [HtmlAttributeName(Grid.Features.RowSelectors.Constants.GridRowSelectorsTagHelper.CheckBoxStateChangingEventAttributeName)]
        public string CheckBoxStateChanging
        {
            get
            {
                return _checkBoxStateChanging;
            }
            set
            {
                _checkBoxStateChanging = value;
                ClientEvents.Add(GridRowSelectorsClientEvents.CheckBoxStateChanging, _checkBoxStateChanging);
            }
        }

        private string _checkBoxStateChanged;

        /// <summary>
        /// Event fired after a row selector checkbox had changed state.
        /// Function takes arguments evt and ui.
        /// Use ui.row to get reference to the row the clicked row selector resides in.
        /// Use ui.rowIndex to get the index of the row the clicked row selector resides in.
        /// Use ui.rowKey to get the key of the row the clicked row selector resides in.
        /// Use ui.rowSelector to get reference to the row selector cell.
        /// Use ui.owner to get reference to igRowSelectors.
        /// Use ui.grid to get reference to the igGrid the igRowSelectors are initialized for.
        /// Use ui.state to get the state of the checkbox ("on","off").
        /// Use ui.isHeader to check if the header check box is the one being clicked. In this case no row related args are passed.
        /// </summary>
        [HtmlAttributeName(Grid.Features.RowSelectors.Constants.GridRowSelectorsTagHelper.CheckBoxStateChangedEventAttributeName)]
        public string CheckBoxStateChanged
        {
            get
            {
                return _checkBoxStateChanged;
            }
            set
            {
                _checkBoxStateChanged = value;
                ClientEvents.Add(GridRowSelectorsClientEvents.CheckBoxStateChanged, _checkBoxStateChanged);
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
            
            context.Items.Add<GridRowSelectors>(this);
            await output.GetChildContentAsync();

            context.Items.Get<TreeGridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
