using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Combo
{
    /// <summary>
    /// Class processing Combo TagHelper.
    /// </summary>
    [HtmlTargetElement(Constants.ComboTagHelper.ElementName)]
    [RestrictChildren(Constants.ComboGroupingTagHelper.ElementName,
        Constants.ComboInitialSelectedItemsSettingsTagHelper.ElementName,
        Constants.ComboLoadOnDemandSettingsTagHelper.ElementName,
        Constants.ComboMultiSelectionSettingsTagHelper.ElementName,
        Constants.ComboValidatorOptionsTagHelper.ElementName)]
    public class ComboTagHelper : ComboModel
    {
        public ComboTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
            
        }

        #region Event Mappings

        private string _rendered;

        /// <summary>
        /// Event which is raised after rendering of the combo completes.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the combo performing rendering.
        /// Use ui.element to get a reference to the main/top combo element.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get
            {
                return _rendered;
            }
            set
            {
                _rendered = value;
                ClientEvents.Add(ComboClientEvents.Rendered, _rendered);
            }
        }
        private string _dataBinding;

        /// <summary>
        /// Event which is raised before data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to igCombo.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource used by combo.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.DataBindingEventAttributeName)]
        public string DataBinding
        {
            get
            {
                return _dataBinding;
            }
            set
            {
                _dataBinding = value;
                ClientEvents.Add(ComboClientEvents.DataBinding, _dataBinding);
            }
        }
        private string _dataBound;

        /// <summary>
        /// Event which is raised after data binding is complete.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to obtain reference to igCombo performing the data binding.
        /// Use ui.dataView to get a reference to the data igCombo is databound to.
        /// Use ui.success to see if the databinding was performed correctly.
        /// Use ui.errorMessage to get the error message if the databinding failed.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.DataBoundEventAttributeName)]
        public string DataBound
        {
            get
            {
                return _dataBound;
            }
            set
            {
                _dataBound = value;
                ClientEvents.Add(ComboClientEvents.DataBound, _dataBound);
            }
        }
        private string _filtering;

        /// <summary>
        /// Event which is raised before data filtering.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.expression to obtain reference to array which contains expressions supported by $.ig.DataSource.
        /// Each expression-item contains following members: fieldName (textKey), cond (filteringCondition), expr (value/string to filter).
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.FilteringEventAttributeName)]
        public string Filtering
        {
            get
            {
                return _filtering;
            }
            set
            {
                _filtering = value;
                ClientEvents.Add(ComboClientEvents.Filtering, _filtering);
            }
        }
        private string _filtered;

        /// <summary>
        /// Event which is raised after filtering.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.expression to obtain reference to array which contains expressions supported by $.ig.DataSource.
        /// Each expression-item contains following members: fieldName (textKey), cond (filteringCondition), expr (value/string to filter).
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.FilteredEventAttributeName)]
        public string Filtered
        {
            get
            {
                return _filtered;
            }
            set
            {
                _filtered = value;
                ClientEvents.Add(ComboClientEvents.Filtered, _filtered);
            }
        }
        private string _itemsRendering;

        /// <summary>
        /// Event which is raised before rendering of the combo items is performed.
        /// Function takes arguments evt and ui. Use ui.owner to get a reference to the combo performing rendering.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.ItemsRenderingEventAttributeName)]
        public string ItemsRendering
        {
            get
            {
                return _itemsRendering;
            }
            set
            {
                _itemsRendering = value;
                ClientEvents.Add(ComboClientEvents.ItemsRendering, _itemsRendering);
            }
        }
        private string _itemsRendered;

        /// <summary>
        /// Event which is raised after rendering of the combo items completes.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the combo performing rendering.
        /// Use ui.items to get a reference to the items rendered.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.ItemsRenderedEventAttributeName)]
        public string ItemsRendered
        {
            get
            {
                return _itemsRendered;
            }
            set
            {
                _itemsRendered = value;
                ClientEvents.Add(ComboClientEvents.ItemsRendered, _itemsRendered);
            }
        }
        private string _dropDownOpening;

        /// <summary>
        /// Event which is raised before drop-down list is opened.
        /// Return false in order to cancel drop-down action.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.DropDownOpeningEventAttributeName)]
        public string DropDownOpening
        {
            get
            {
                return _dropDownOpening;
            }
            set
            {
                _dropDownOpening = value;
                ClientEvents.Add(ComboClientEvents.DropDownOpening, _dropDownOpening);
            }
        }
        private string _dropDownOpened;

        /// <summary>
        /// Event which is raised after drop-down list was opened.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.DropDownOpenedEventAttributeName)]
        public string DropDownOpened
        {
            get
            {
                return _dropDownOpened;
            }
            set
            {
                _dropDownOpened = value;
                ClientEvents.Add(ComboClientEvents.DropDownOpened, _dropDownOpened);
            }
        }
        private string _dropDownClosing;

        /// <summary>
        /// Event which is raised before drop-down list is closed.
        /// Return false in order to cancel hide action.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.DropDownClosingEventAttributeName)]
        public string DropDownClosing
        {
            get
            {
                return _dropDownClosing;
            }
            set
            {
                _dropDownClosing = value;
                ClientEvents.Add(ComboClientEvents.DropDownClosing, _dropDownClosing);
            }
        }
        private string _dropDownClosed;

        /// <summary>
        /// Event which is raised after drop-down list was closed.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.DropDownClosedEventAttributeName)]
        public string DropDownClosed
        {
            get
            {
                return _dropDownClosed;
            }
            set
            {
                _dropDownClosed = value;
                ClientEvents.Add(ComboClientEvents.DropDownClosed, _dropDownClosed);
            }
        }
        private string _selectionChanging;

        /// <summary>
        /// Event which is raised before selection change.
        /// Return false in order to cancel change.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.items to obtain reference to array of new selected items. That can be null.
        /// Use ui.oldItems to obtain reference to array of old selected items. That can be null.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.SelectionChangingEventAttributeName)]
        public string SelectionChanging
        {
            get
            {
                return _selectionChanging;
            }
            set
            {
                _selectionChanging = value;
                ClientEvents.Add(ComboClientEvents.SelectionChanging, _selectionChanging);
            }
        }
        private string _selectionChanged;

        /// <summary>
        /// Event which is raised after selection change.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.items to obtain reference to array of new selected items. That can be null.
        /// Use ui.oldItems to obtain reference to array of old selected items. That can be null.
        /// </summary>
        [HtmlAttributeName(Constants.ComboTagHelper.SelectionChangedEventAttributeName)]
        public string SelectionChanged
        {
            get
            {
                return _selectionChanged;
            }
            set
            {
                _selectionChanged = value;
                ClientEvents.Add(ComboClientEvents.SelectionChanged, _selectionChanged);
            }
        }

        #endregion

        /// <summary>
        /// The model, which the combo will bound
        /// </summary>
        public ModelExpression For { get; set; }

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

            context.Items.Add<ComboTagHelper>(this);
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            if (this.For != null)
            {
                this.AssociateWithModel();
            }

            var renderer = new ComboRenderer(this.HtmlHelper, this);
            this.DataBind();

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }

        /// <summary>
        /// Binding the the combo to the model
        /// </summary>
        private void AssociateWithModel()
        {
            var initialSelectedItem = new ComboInitialSelectedItemsSettings { Value = this.For.Model };
            this.InitialSelectedItemsSettings.Add(initialSelectedItem);
            this.InputName = this.For.Name;

            var metadata = this.For.Metadata;
            InfragisticsSuite<ComboTagHelper>.AdjustForDataAnnotationsBase(this.HtmlHelper, this, metadata.DisplayName,
                false, false, false, metadata);
        }
    }
}
