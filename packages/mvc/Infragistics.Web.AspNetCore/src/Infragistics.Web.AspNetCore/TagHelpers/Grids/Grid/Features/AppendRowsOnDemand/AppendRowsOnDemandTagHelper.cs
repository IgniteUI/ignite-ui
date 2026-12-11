using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.AppendRowsOnDemand
{
    [HtmlTargetElement(Constants.AppendRowsOnDemandTagHelper.ElementName,
        ParentTag = Features.Constants.FeaturesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class AppendRowsOnDemandTagHelper : GridAppendRowsOnDemand
    {
        private string _rowsRequesting;

        /// <summary> 
        /// Event fired before the rows are requested from the remote endpoint.
        /// Return false in order to cancel requesting of rows.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridAppendRowsOnDemand.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.chunkIndex to get next chunk index.
        /// Use ui.chunkSize to get next chunk size.
        /// </summary>
        [HtmlAttributeName(Constants.AppendRowsOnDemandTagHelper.RowsRequestingEventAttributeName)]
        public string RowsRequesting
        {
            get
            {
                return _rowsRequesting;
            }
            set
            {
                _rowsRequesting = value;
                ClientEvents.Add(GridAppendRowsOnDemandClientEvents.RowsRequesting, _rowsRequesting);
            }
        }

        private string _rowsRequested;

        /// <summary>
        /// Event fired after the requested rows are returned from the remote endpoint, but before grid data rebinds. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGridAppendRowsOnDemand.
        /// Use ui.owner.grid to get reference to igGrid.
        /// Use ui.chunkIndex to get current chunk index.
        /// Use ui.chunkSize to get chunk size.
        /// Use ui.rows to get requested rows.
        /// </summary>
        [HtmlAttributeName(Constants.AppendRowsOnDemandTagHelper.RowsRequestedEventAttributeName)]
        public string RowsRequested
        {
            get
            {
                return _rowsRequested;
            }
            set
            {
                _rowsRequested = value;
                ClientEvents.Add(GridAppendRowsOnDemandClientEvents.RowsRequested, _rowsRequested);
            }
        }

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
