using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.GridTagHelper.ElementName)]
    [RestrictChildren(Constants.ColumnsTagHelper.ElementName,
        Grid.Features.Constants.FeaturesTagHelper.ElementName,
        Constants.RestSettingsTagHelper.ElementName,
        Constants.ScrollSettingsTagHelper.ElementName,
        Constants.ColumnLayoutsTagHelper.ElementName)]
    public class GridTagHelper : GridModel
    {
        public GridTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }

        #region Event Mappings
        private string _cellClick;

        /// <summary>
        /// Event fired when a cell is clicked.
        /// Function takes arguments evt and ui.
        /// Use ui.cellElement to get reference to cell DOM element.
        /// Use ui.rowIndex to get row index.
        /// Use ui.colIndex to get column index.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.CellClickEventAttributeName)]
        public string CellClick
        {
            get
            {
                return _cellClick;
            }
            set
            {
                _cellClick = value;
                ClientEvents.Add(GridClientEvents.CellClick, _cellClick);
            }
        }

        private string _cellRightClick;

        /// <summary>
        /// Event fired when a cell is right clicked.
        /// Function takes arguments evt and ui.
        /// Use ui.cellElement to get reference to cell DOM element.
        /// Use ui.rowIndex to get row index.
        /// Use ui.colIndex to get column index.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.CellRightClickEventAttributeName)]
        public string CellRightClick
        {
            get
            {
                return _cellRightClick;
            }
            set
            {
                _cellRightClick = value;
                ClientEvents.Add(GridClientEvents.CellRightClick, _cellRightClick);
            }
        }

        private string _dataBinding;

        /// <summary>
        /// Event fired before data binding takes place.
        /// Return false in order to cancel data binding.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.DataBindingEventAttributeName)]
        public string DataBinding
        {
            get
            {
                return _dataBinding;
            }
            set
            {
                _dataBinding = value;
                ClientEvents.Add(GridClientEvents.DataBinding, _dataBinding);
            }
        }

        private string _dataBound;

        /// <summary>
        /// Event fired after data binding is complete.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.DataBoundEventAttributeName)]
        public string DataBound
        {
            get
            {
                return _dataBound;
            }
            set
            {
                _dataBound = value;
                ClientEvents.Add(GridClientEvents.DataBound, _dataBound);
            }
        }

        private string _rendering;

        /// <summary>
        /// Event fired before the grid starts rendering (all contents).
        /// This event is fired only when the grid is being initialized. 
        /// It will not be fired if the grid is rebound to its data 
        /// (for example, when calling the dataBind() API method 
        /// or when changing the page size (when paging is enabled)).
        /// Return false in order to cancel grid rendering.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get
            {
                return _rendering;
            }
            set
            {
                _rendering = value;
                ClientEvents.Add(GridClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event fired after the whole grid widget has been rendered (including headers, footers, etc.).
        /// This event is fired only when the grid is being initialized. 
        /// It will not be fired if the grid is rebound to its data 
        /// (for example, when calling the dataBind() API method 
        /// or when changing the page size (when paging is enabled)).
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get
            {
                return _rendered;
            }
            set
            {
                _rendered = value;
                ClientEvents.Add(GridClientEvents.Rendered, _rendered);
            }
        }

        private string _dataRendering;

        /// <summary>
        /// Event fired before the TBODY holding the data records starts its rendering.
        /// Return false in order to cancel data records rendering.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.DataRenderingEventAttributeName)]
        public string DataRendering
        {
            get
            {
                return _dataRendering;
            }
            set
            {
                _dataRendering = value;
                ClientEvents.Add(GridClientEvents.DataRendering, _dataRendering);
            }
        }

        private string _dataRendered;

        /// <summary>
        /// Event fired after all of the data records in the grid table body have been rendered. 
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.DataRenderedEventAttributeName)]
        public string DataRendered
        {
            get
            {
                return _dataRendered;
            }
            set
            {
                _dataRendered = value;
                ClientEvents.Add(GridClientEvents.DataRendered, _dataRendered);
            }
        }

        private string _headerRendering;

        /// <summary>
        /// Event fired before the header starts its rendering.
        /// Return false in order to cancel header rendering.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.HeaderRenderingEventAttributeName)]
        public string HeaderRendering
        {
            get
            {
                return _headerRendering;
            }
            set
            {
                _headerRendering = value;
                ClientEvents.Add(GridClientEvents.HeaderRendering, _headerRendering);
            }
        }

        private string _headerRendered;

        /// <summary>
        /// Event fired after the header has been rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// Use ui.table to get reference to headers table DOM element.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.HeaderRenderedEventAttributeName)]
        public string HeaderRendered
        {
            get
            {
                return _headerRendered;
            }
            set
            {
                _headerRendered = value;
                ClientEvents.Add(GridClientEvents.HeaderRendered, _headerRendered);
            }
        }

        private string _footerRendering;

        /// <summary>
        /// Event fired before the footer starts its rendering.
        /// Return false in order to cancel footer rendering.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.FooterRenderingEventAttributeName)]
        public string FooterRendering
        {
            get
            {
                return _footerRendering;
            }
            set
            {
                _footerRendering = value;
                ClientEvents.Add(GridClientEvents.FooterRendering, _footerRendering);
            }
        }

        private string _footerRendered;

        /// <summary>
        /// Event fired after the footer has been rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// Use ui.table to get reference to footers table DOM element.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.FooterRenderedEventAttributeName)]
        public string FooterRendered
        {
            get
            {
                return _footerRendered;
            }
            set
            {
                _footerRendered = value;
                ClientEvents.Add(GridClientEvents.FooterRendered, _footerRendered);
            }
        }

        private string _headerCellRendered;

        /// <summary>
        /// Event fired after every TH in the grid header has been rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// Use ui.columnKey to get column key.
        /// Use ui.th to get reference to header cell DOM element.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.HeaderCellRenderedEventAttributeName)]
        public string HeaderCellRendered
        {
            get
            {
                return _headerCellRendered;
            }
            set
            {
                _headerCellRendered = value;
                ClientEvents.Add(GridClientEvents.HeaderCellRendered, _headerCellRendered);
            }
        }

        private string _rowsRendering;

        /// <summary>
        /// Event fired before actual data rows (TRs) are rendered.
        /// Return false in order to cancel rows rendering.     
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// Use ui.tbody to get reference to grid's table body.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.RowsRenderingEventAttributeName)]
        public string RowsRendering
        {
            get
            {
                return _rowsRendering;
            }
            set
            {
                _rowsRendering = value;
                ClientEvents.Add(GridClientEvents.RowsRendering, _rowsRendering);
            }
        }

        private string _rowsRendered;

        /// <summary>
        /// Event fired after data rows are rendered.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// Use ui.tbody to get reference to grid's table body.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.RowsRenderedEventAttributeName)]
        public string RowsRendered
        {
            get
            {
                return _rowsRendered;
            }
            set
            {
                _rowsRendered = value;
                ClientEvents.Add(GridClientEvents.RowsRendered, _rowsRendered);
            }
        }

        private string _schemaGenerated;

        /// <summary>
        /// Event fired after $.ig.DataSource schema has been generated, in case it needs to be modified.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// Use ui.schema to get reference to data source schema.
        /// Use ui.dataSource to get reference to data source.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.SchemaGeneratedEventAttributeName)]
        public string SchemaGenerated
        {
            get
            {
                return _schemaGenerated;
            }
            set
            {
                _schemaGenerated = value;
                ClientEvents.Add(GridClientEvents.SchemaGenerated, _schemaGenerated);
            }
        }

        private string _columnsCollectionModified;

        /// <summary>
        /// Event fired after the columns colection has been modified(e.g. a column is hidden).
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get reference to igGrid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.ColumnsCollectionModifiedEventAttributeName)]
        public string ColumnsCollectionModified
        {
            get
            {
                return _columnsCollectionModified;
            }
            set
            {
                _columnsCollectionModified = value;
                ClientEvents.Add(GridClientEvents.ColumnsCollectionModified, _columnsCollectionModified);
            }
        }

        private string _requestError;

        /// <summary>
        /// Event fired if there is an error in the request, when the grid is doing a remote operation,
        /// such as data binding, paging, sorting, etc. 
        /// Use ui.owner to get a reference to the grid.
        /// Use ui.message to get the error message coming from the server.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.RequestErrorEventAttributeName)]
        public string RequestError
        {
            get
            {
                return _requestError;
            }
            set
            {
                _requestError = value;
                ClientEvents.Add(GridClientEvents.RequestError, _requestError);
            }
        }

        private string _created;

        /// <summary>
        /// Fired when the grid is created and the initial structure is rendered (this doesn't necessarily imply the data will be there if the data source is remote). 
        /// Use ui.owner to get a reference to the grid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.CreatedEventAttributeName)]
        public string Created
        {
            get
            {
                return _created;
            }
            set
            {
                _created = value;
                ClientEvents.Add(GridClientEvents.Created, _created);
            }
        }

        private string _destroyed;

        /// <summary>
        /// Fired when the grid is destroyed.
        /// Use ui.owner to get a reference to the grid.
        /// </summary>
        [HtmlAttributeName(Constants.GridTagHelper.DestroyedEventAttributeName)]
        public string Destroyed
        {
            get
            {
                return _destroyed;
            }
            set
            {
                _destroyed = value;
                ClientEvents.Add(GridClientEvents.Destroyed, _destroyed);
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

            context.Items.Add<GridModel>(this);
            
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new GridRenderer(this.HtmlHelper, this);
            this.DataBind();

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
