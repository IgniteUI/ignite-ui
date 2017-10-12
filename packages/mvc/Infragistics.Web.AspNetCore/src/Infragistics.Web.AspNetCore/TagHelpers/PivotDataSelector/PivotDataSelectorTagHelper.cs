using Infragistics.Web.Mvc.TagHelpers.PivotGrid;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.PivotDataSelector
{
    [HtmlTargetElement(Constants.PivotDataSelectorTagHelper.ElementName)]
    [RestrictChildren(PivotGrid.Constants.DragAndDropSettingsTagHelper.ElementName,
        PivotGrid.Constants.DataSourceOptionsTagHelper.ElementName)]
    public class PivotDataSelectorTagHelper : PivotDataSelectorModel, IPivotTagHelper
    {
        public PivotDataSelectorTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        private string _dataSelectorRendered;

        /// <summary>
        /// Event which is raised after the data selector is rendered. Changing the data source instance will re-render the data selector.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the data selector.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.DataSelectorRenderedEventAttributeName)]
        public string DataSelectorRendered
        {
            get
            {
                return _dataSelectorRendered;
            }
            set
            {
                _dataSelectorRendered = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.DataSelectorRendered, _dataSelectorRendered);
            }
        }

        private string _dataSourceInitialized;

        /// <summary>
        /// Event which is raised after the data source has initialized.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the data selector.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.error to see if an error has occured during initialization.<br></br>
        /// Use ui.metadataTreeRoot to get a reference to the root of the data source metatadata root item.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.DataSourceInitializedEventAttributeName)]
        public string DataSourceInitialized
        {
            get
            {
                return _dataSourceInitialized;
            }
            set
            {
                _dataSourceInitialized = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.DataSourceInitialized, _dataSourceInitialized);
            }
        }

        private string _dataSourceUpdated;

        /// <summary>
        /// Event which is raised after the data source has updated.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the data selector.<br></br>
        /// Use ui.dataSource to get a reference to the data source.<br></br>
        /// Use ui.error to see if an error has occured during update.<br></br>
        /// Use ui.result to get the result of the update operation.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.DataSourceUpdatedEventAttributeName)]
        public string DataSourceUpdated
        {
            get
            {
                return _dataSourceUpdated;
            }
            set
            {
                _dataSourceUpdated = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.DataSourceUpdated, _dataSourceUpdated);
            }
        }

        private string _deferUpdateChanged;

        /// <summary>
        /// Event which is raised when the defer update checkbox changes.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.owner to get a reference to the data selector.<br></br>
        /// Use ui.deferUpdate to get the defer update value.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.DeferUpdateChangedEventAttributeName)]
        public string DeferUpdateChanged
        {
            get
            {
                return _deferUpdateChanged;
            }
            set
            {
                _deferUpdateChanged = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.DeferUpdateChanged, _deferUpdateChanged);
            }
        }

        private string _dragStart;

        /// <summary>
        /// Event which is raised on drag start.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.originalPosition to get a reference to the original position of the draggable element.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.DragStartEventAttributeName)]
        public string DragStart
        {
            get
            {
                return _dragStart;
            }
            set
            {
                _dragStart = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.DragStart, _dragStart);
            }
        }

        private string _drag;

        /// <summary>
        /// Event which is raised on drag.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.originalPosition to get a reference to the original position of the draggable element.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.DragEventAttributeName)]
        public string Drag
        {
            get
            {
                return _drag;
            }
            set
            {
                _drag = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.Drag, _drag);
            }
        }

        private string _dragStop;

        /// <summary>
        /// Event which is raised on drag stop.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.originalPosition to get a reference to the original position of the draggable element.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.DragStopEventAttributeName)]
        public string DragStop
        {
            get
            {
                return _dragStop;
            }
            set
            {
                _dragStop = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.DragStop, _dragStop);
            }
        }

        private string _metadataDropping;

        /// <summary>
        /// Event which is raised before a metadata item drop.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.targetElement for a reference to the drop target.<br></br>
        /// Use ui.draggedElement for a reference to the metadata item element.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.metadataIndex to get the index at which the metadata will be inserted.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.MetadataDroppingEventAttributeName)]
        public string MetadataDropping
        {
            get
            {
                return _metadataDropping;
            }
            set
            {
                _metadataDropping = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.MetadataDropping, _metadataDropping);
            }
        }

        private string _metadataDropped;

        /// <summary>
        /// Event which is raised after a metadata item drop.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.targetElement for a reference to the drop target.<br></br>
        /// Use ui.draggedElement for a reference to the metadata item element.<br></br>
        /// Use ui.metadata	to get a reference to the data.<br></br>
        /// Use ui.metadataIndex to get the index at which the metadata will be inserted.<br></br>
        /// Use ui.helper to get a reference to the helper.<br></br>
        /// Use ui.offset to get a reference to the offset.<br></br>
        /// Use ui.position to get a reference to the current position of the draggable element.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.MetadataDroppedEventAttributeName)]
        public string MetadataDropped
        {
            get
            {
                return _metadataDropped;
            }
            set
            {
                _metadataDropped = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.MetadataDropped, _metadataDropped);
            }
        }

        private string _metadataRemoving;

        /// <summary>
        /// Event which is raised before a metadata item is removed when the user clicks the close icon.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.targetElement for a reference to the dragged element.<br></br>
        /// Use ui.metadata	to get a reference to the data.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.MetadataRemovingEventAttributeName)]
        public string MetadataRemoving
        {
            get
            {
                return _metadataRemoving;
            }
            set
            {
                _metadataRemoving = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.MetadataRemoving, _metadataRemoving);
            }
        }

        private string _metadataRemoved;

        /// <summary>
        /// Event which is raised after a metadata item is removed when the user clicks the close icon.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.metadata	to get a reference to the data.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.MetadataRemovedEventAttributeName)]
        public string MetadataRemoved
        {
            get
            {
                return _metadataRemoved;
            }
            set
            {
                _metadataRemoved = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.MetadataRemoved, _metadataRemoved);
            }
        }

        private string _filterDropDownOpening;

        /// <summary>
        /// Event which is raised before the filter members drop down opens.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.FilterDropDownOpeningEventAttributeName)]
        public string FilterDropDownOpening
        {
            get
            {
                return _filterDropDownOpening;
            }
            set
            {
                _filterDropDownOpening = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.FilterDropDownOpening, _filterDropDownOpening);
            }
        }

        private string _filterDropDownOpened;

        /// <summary>
        /// Event which is raised after the filter members drop down opens.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.<br></br>
        /// Use ui.dropDownElement for a reference to the drop down.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.FilterDropDownOpenedEventAttributeName)]
        public string FilterDropDownOpened
        {
            get
            {
                return _filterDropDownOpened;
            }
            set
            {
                _filterDropDownOpened = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.FilterDropDownOpened, _filterDropDownOpened);
            }
        }

        private string _filterMembersLoaded;

        /// <summary>
        /// Event which is raised after the filter members are loaded.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.rootFilterMembers for a collection with the root filter members.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.FilterMembersLoadedEventAttributeName)]
        public string FilterMembersLoaded
        {
            get
            {
                return _filterMembersLoaded;
            }
            set
            {
                _filterMembersLoaded = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.FilterMembersLoaded, _filterMembersLoaded);
            }
        }

        private string _filterDropDownOk;

        /// <summary>
        /// Event which is raised after the OK button in the filter members drop down is clicked.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.<br></br>
        /// Use ui.filterMembers for a collection with the selected filter members. If all filter members are selected the collection will be empty.<br></br>
        /// Use ui.dropDownElement for a reference to the drop down.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.FilterDropDownOkEventAttributeName)]
        public string FilterDropDownOk
        {
            get
            {
                return _filterDropDownOk;
            }
            set
            {
                _filterDropDownOk = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.FilterDropDownOk, _filterDropDownOk);
            }
        }

        private string _filterDropDownClosing;

        /// <summary>
        /// Event which is raised before the filter members drop down closes.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.<br></br>
        /// Use ui.dropDownElement for a reference to the drop down.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.FilterDropDownClosingEventAttributeName)]
        public string FilterDropDownClosing
        {
            get
            {
                return _filterDropDownClosing;
            }
            set
            {
                _filterDropDownClosing = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.filterDropDownClosing, _filterDropDownClosing);
            }
        }

        private string _filterDropDownClosed;

        /// <summary>
        /// Event which is raised after the filter members drop down closes.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.hierarchy for a reference to the hierarchy.
        /// </summary>
        [HtmlAttributeName(Constants.PivotDataSelectorTagHelper.FilterDropDownClosedEventAttributeName)]
        public string FilterDropDownClosed
        {
            get
            {
                return _filterDropDownClosed;
            }
            set
            {
                _filterDropDownClosed = value;
                ClientEvents.Add(PivotDataSelectorClientEvents.FilterDropDownClosed, _filterDropDownClosed);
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

            context.Items.Add<IPivotTagHelper>(this);

            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new PivotDataSelectorRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
