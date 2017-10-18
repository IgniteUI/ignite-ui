using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Summaries
{
    [HtmlTargetElement(Constants.SummariesTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName)]
    [RestrictChildren(Constants.SummariesColumnSettingsTagHelper.ElemetnName,
        Constants.EmptyCellTextTemplateTagHelper.ElementName,
        Constants.ResultTemplateTagHelper.ElementName)]
    public class SummariesTagHelper : GridSummaries
    {
        #region Evemnt Mappings
        private string _dropDownOpening;

        /// <summary> 
        /// Event fired before drop down is opened for a specific column summary. 
        /// Return false in order to cancel opening the drop down.
        /// Function takes arguments evt and ui.
        /// Use ui.columnKey to get column key of the column where drop down is opening.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.DropDownOpeningEventAttributeName)]
        public string DropDownOpening
        {
            get
            {
                return _dropDownOpening;
            }
            set
            {
                _dropDownOpening = value;
                ClientEvents.Add(GridSummariesClientEvents.DropDownOpening, _dropDownOpening);
            }
        }


        private string _dropDownOpened;

        /// <summary>
        /// Event fired after the summaries dropdown is opened for a specific column.
        /// Function takes arguments evt and ui.
        /// Use ui.columnKey to get column key of the column where drop down is shown.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.DropDownOpenedEventAttributeName)]
        public string DropDownOpened
        {
            get
            {
                return _dropDownOpened;
            }
            set
            {
                _dropDownOpened = value;
                ClientEvents.Add(GridSummariesClientEvents.DropDownOpened, _dropDownOpened);
            }
        }


        private string _dropDownClosing;

        /// <summary>
        /// Event fired before the dropdown for a summary column starts closing. 
        /// Return false in order to cancel closing the drop down.
        /// Function takes arguments evt and ui.
        /// Use ui.columnKey to get column key of the column where drop down is closing.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.DropDownClosingEventAttributeName)]
        public string DropDownClosing
        {
            get
            {
                return _dropDownClosing;
            }
            set
            {
                _dropDownClosing = value;
                ClientEvents.Add(GridSummariesClientEvents.DropDownClosing, _dropDownClosing);
            }
        }


        private string _dropDownClosed;

        /// <summary>
        /// Event fired after the dropdown for a summary column is closed. 
        /// Function takes arguments evt and ui.
        /// Use ui.columnKey to get column key of the column where drop down is closing.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.DropDownClosedEventAttributeName)]
        public string DropDownClosed
        {
            get
            {
                return _dropDownClosed;
            }
            set
            {
                _dropDownClosed = value;
                ClientEvents.Add(GridSummariesClientEvents.DropDownClosed, _dropDownClosed);
            }
        }


        private string _summariesCalculating;

        /// <summary>
        /// Event fired before summaries calculations are made.
        /// Return false in order to cancel calculation of summaries.
        /// Function takes arguments evt and ui.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.SummariesCalculatingEventAttributeName)]
        public string SummariesCalculating
        {
            get
            {
                return _summariesCalculating;
            }
            set
            {
                _summariesCalculating = value;
                ClientEvents.Add(GridSummariesClientEvents.SummariesCalculating, _summariesCalculating);
            }
        }


        private string _summariesCalculated;

        /// <summary>
        /// Event fired after summaries calculation are completely made.
        /// Function takes arguments evt and ui.
        /// Use ui.data to get data for calculated summaries.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.SummariesCalculatedEventAttributeName)]
        public string SummariesCalculated
        {
            get
            {
                return _summariesCalculated;
            }
            set
            {
                _summariesCalculated = value;
                ClientEvents.Add(GridSummariesClientEvents.SummariesCalculated, _summariesCalculated);
            }
        }


        private string _summariesMethodSelectionChanged;

        /// <summary>
        /// Event fired when user selects/deselects summary method from checkbox. 
        /// Function takes arguments evt and ui.
        /// Use ui.columnKey to get column key of the column where it is changed selection of summary method.
        /// Use ui.isSelected to get whether method is selected or not.
        /// Use ui.methodName to get summary method name.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.SummariesMethodSelectionChangedEventAttributeName)]
        public string SummariesMethodSelectionChanged
        {
            get
            {
                return _summariesMethodSelectionChanged;
            }
            set
            {
                _summariesMethodSelectionChanged = value;
                ClientEvents.Add(GridSummariesClientEvents.SummariesMethodSelectionChanged, _summariesMethodSelectionChanged);
            }
        }


        private string _summariesToggling;

        /// <summary>
        /// Event is fired before summary rows start toggling. 
        /// Return false in order to cancel showing/hiding of summaries.
        /// Function takes arguments evt and ui.
        /// Use ui.isToShow to get whether summaries are shown or not.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.SummariesTogglingEventAttributeName)]
        public string SummariesToggling
        {
            get
            {
                return _summariesToggling;
            }
            set
            {
                _summariesToggling = value;
                ClientEvents.Add(GridSummariesClientEvents.SummariesToggling, _summariesToggling);
            }
        }


        private string _summariesToggled;

        /// <summary>
        /// Event is fired after summary rows are toggled.
        /// Function takes arguments evt and ui.
        /// Use ui.isToShow to get whether summaries are shown or not.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.SummariesToggledEventAttributeName)]
        public string SummariesToggled
        {
            get
            {
                return _summariesToggled;
            }
            set
            {
                _summariesToggled = value;
                ClientEvents.Add(GridSummariesClientEvents.SummariesToggled, _summariesToggled);
            }
        }


        private string _dropDownOKClicked;

        /// <summary>
        /// Event is fired when OK button is clicked in drop down.
        /// Function takes arguments evt and ui.
        /// Use ui.columnKey to get column key for which OK button is clicked.
        /// Use ui.eventData to get data about which summary methods are(not) selected. Format of event data is {Type = "min"; active: false};.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.DropDownOKClickedEventAttributeName)]
        public string DropDownOKClicked
        {
            get
            {
                return _dropDownOKClicked;
            }
            set
            {
                _dropDownOKClicked = value;
                ClientEvents.Add(GridSummariesClientEvents.DropDownOKClicked, _dropDownOKClicked);
            }
        }


        private string _dropDownCancelClicked;

        /// <summary>
        /// Event is fired when Cancel button is clicked in drop down.
        /// Function takes arguments evt and ui.
        /// Use ui.columnKey to get column key for which Cancel button is clicked.
        /// Use ui.owner in order to access the igGridSummaries widget object.
        /// </summary>
        [HtmlAttributeName(Constants.SummariesTagHelper.DropDownCancelClickedEventAttributeName)]
        public string DropDownCancelClicked
        {
            get
            {
                return _dropDownCancelClicked;
            }
            set
            {
                _dropDownCancelClicked = value;
                ClientEvents.Add(GridSummariesClientEvents.DropDownCancelClicked, _dropDownCancelClicked);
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

            context.Items.Add<SummariesTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GridModel>().Features.Add(this);
            output.SuppressOutput();
        }
    }
}
