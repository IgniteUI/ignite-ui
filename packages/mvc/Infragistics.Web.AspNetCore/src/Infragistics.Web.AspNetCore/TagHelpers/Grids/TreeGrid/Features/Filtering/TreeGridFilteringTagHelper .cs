using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid.Features.Filtering
{
    [HtmlTargetElement(Constants.TreeGridFilteringTagHelper.ElementName,
        ParentTag = Features.Constants.TreeGridFeaturesTagHelper.ElementName)]
    [RestrictChildren(Grid.Features.Filtering.Constants.FilteringColumnSettingsTagHelper.ElementName,
        Grid.Features.Filtering.Constants.FilterDialogAddConditionDropDownTemplateTagHelper.ElementName,
        Grid.Features.Filtering.Constants.FilterDialogAddConditionTemplateTagHelper.ElementName,
        Grid.Features.Filtering.Constants.FilterDialogFilterConditionTemplateTagHelper.ElementName,
        Grid.Features.Filtering.Constants.FilterDialogFilterTemplateTagHelper.ElementName,
        Grid.Features.Filtering.Constants.FilteringTooltipTemplateTagHelper.ElementName,
        Grid.Features.Filtering.Constants.FilterSummaryTemplateTagHelper.ElementName)]
    public class TreeGridFilteringTagHelper : TreeGridFiltering
    {
        #region Event Mappings
        private string _dataFiltering;

        /// <summary>
        /// Event fired before a filtering operation is executed (remote request or local). 
        /// Return false in order to cancel filtering operation.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.columnIndex to get column index.
        /// Use ui.columnKey to get column key.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.DataFilteringEventAttributeName)]
        public string DataFiltering
        {
            get
            {
                return _dataFiltering;
            }
            set
            {
                _dataFiltering = value;
                ClientEvents.Add(GridFilteringClientEvents.DataFiltering, _dataFiltering);
            }
        }

        private string _dataFiltered;

        /// <summary>
        /// Event fired after the filtering has been executed and results are rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.columnIndex to get column index.
        /// Use ui.columnKey to get column key.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.DataFilteredEventAttributeName)]
        public string DataFiltered
        {
            get
            {
                return _dataFiltered;
            }
            set
            {
                _dataFiltered = value;
                ClientEvents.Add(GridFilteringClientEvents.DataFiltered, _dataFiltered);
            }
        }

        private string _dropDownOpening;

        /// <summary>
        /// Event fired before the filter dropdown is opened for a specific column. 
        /// Return false in order to cancel dropdown opening.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.DropDownOpeningEventAttributeName)]
        public string DropDownOpening
        {
            get
            {
                return _dropDownOpening;
            }
            set
            {
                _dropDownOpening = value;
                ClientEvents.Add(GridFilteringClientEvents.DropDownOpening, _dropDownOpening);
            }
        }

        private string _dropDownOpened;

        /// <summary>
        /// Event fired after the filter dropdown is opened for a specific column. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.DropDownOpenedEventAttributeName)]
        public string DropDownOpened
        {
            get
            {
                return _dropDownOpened;
            }
            set
            {
                _dropDownOpened = value;
                ClientEvents.Add(GridFilteringClientEvents.DropDownOpened, _dropDownOpened);
            }
        }

        private string _dropDownClosing;

        /// <summary>
        /// Event fired before the filter dropdown starts closing. 
        /// Return false in order to cancel dropdown closing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.DropDownClosingEventAttributeName)]
        public string DropDownClosing
        {
            get
            {
                return _dropDownClosing;
            }
            set
            {
                _dropDownClosing = value;
                ClientEvents.Add(GridFilteringClientEvents.DropDownClosing, _dropDownClosing);
            }
        }

        private string _dropDownClosed;

        /// <summary>
        /// Event fired after a filter column dropdown is completely closed. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dropDown to get reference to dropdown DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.DropDownClosedEventAttributeName)]
        public string DropDownClosed
        {
            get
            {
                return _dropDownClosed;
            }
            set
            {
                _dropDownClosed = value;
                ClientEvents.Add(GridFilteringClientEvents.DropDownClosed, _dropDownClosed);
            }
        }

        private string _filterDialogOpening;

        /// <summary>
        /// Event fired before the advanced filtering dialog is opened.
        /// Return false in order to cancel filter dialog opening.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogOpeningEventAttributeName)]
        public string FilterDialogOpening
        {
            get
            {
                return _filterDialogOpening;
            }
            set
            {
                _filterDialogOpening = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogOpening, _filterDialogOpening);
            }
        }

        private string _filterDialogOpened;

        /// <summary>
        /// Event fired after the advanced filter dialog is already opened.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogOpenedEventAttributeName)]
        public string FilterDialogOpened
        {
            get
            {
                return _filterDialogOpened;
            }
            set
            {
                _filterDialogOpened = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogOpened, _filterDialogOpened);
            }
        }

        private string _filterDialogMoving;

        /// <summary>
        /// Event fired every time the advanced filter dialog changes its position.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogMovingEventAttributeName)]
        public string FilterDialogMoving
        {
            get
            {
                return _filterDialogMoving;
            }
            set
            {
                _filterDialogMoving = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogMoving, _filterDialogMoving);
            }
        }

        private string _filterDialogFilterAdding;

        /// <summary>
        /// Event fired before a filter row is added to the advanced filter dialog.
        /// Return false in order to cancel filter adding to the advanced filtering dialog.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.filtersTableBody to get reference to filters table body DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogFilterAddingEventAttributeName)]
        public string FilterDialogFilterAdding
        {
            get
            {
                return _filterDialogFilterAdding;
            }
            set
            {
                _filterDialogFilterAdding = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogFilterAdding, _filterDialogFilterAdding);
            }
        }

        private string _filterDialogFilterAdded;

        /// <summary>
        /// Event fired after a filter row is added to the advanced filter dialog.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.filter to get reference to filters table row DOM element.    
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogFilterAddedEventAttributeName)]
        public string FilterDialogFilterAdded
        {
            get
            {
                return _filterDialogFilterAdded;
            }
            set
            {
                _filterDialogFilterAdded = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogFilterAdded, _filterDialogFilterAdded);
            }
        }

        private string _filterDialogClosing;

        /// <summary>
        /// Event fired before the advanced filter dialog is closed. 
        /// Return false in order to cancel filtering dialog closing.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogClosingEventAttributeName)]
        public string FilterDialogClosing
        {
            get
            {
                return _filterDialogClosing;
            }
            set
            {
                _filterDialogClosing = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogClosing, _filterDialogClosing);
            }
        }

        private string _filterDialogClosed;

        /// <summary>
        /// Event fired after the advanced filter dialog has been closed.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogClosedEventAttributeName)]
        public string FilterDialogClosed
        {
            get
            {
                return _filterDialogClosed;
            }
            set
            {
                _filterDialogClosed = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogClosed, _filterDialogClosed);
            }
        }

        private string _filterDialogContentsRendering;

        /// <summary>
        /// Event fired before the contents of the advanced filter dialog are rendered. 
        /// Return false in order to cancel filtering dialog rendering.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialogElement to get reference to filtering dialog DOM element.  
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogContentsRenderingEventAttributeName)]
        public string FilterDialogContentsRendering
        {
            get
            {
                return _filterDialogContentsRendering;
            }
            set
            {
                _filterDialogContentsRendering = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogContentsRendering, _filterDialogContentsRendering);
            }
        }

        private string _filterDialogContentsRendered;

        /// <summary>
        /// Event fired after the contents of the advanced filter dialog are rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialogElement to get reference to filtering dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogContentsRenderedEventAttributeName)]
        public string FilterDialogContentsRendered
        {
            get
            {
                return _filterDialogContentsRendered;
            }
            set
            {
                _filterDialogContentsRendered = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogContentsRendered, _filterDialogContentsRendered);
            }
        }

        private string _filterDialogFiltering;

        /// <summary>
        /// Event fired when the OK button in the advanced filter dialog is pressed. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridFiltering.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.dialog to get reference to filtering dialog DOM element.
        /// </summary>
        [HtmlAttributeName(Grid.Features.Filtering.Constants.FilteringTagHelper.FilterDialogFilteringEventAttributeName)]
        public string FilterDialogFiltering
        {
            get
            {
                return _filterDialogFiltering;
            }
            set
            {
                _filterDialogFiltering = value;
                ClientEvents.Add(GridFilteringClientEvents.FilterDialogFiltering, _filterDialogFiltering);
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

            context.Items.Add<GridFiltering>(this);

            await output.GetChildContentAsync();

            context.Items.Get<TreeGridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
