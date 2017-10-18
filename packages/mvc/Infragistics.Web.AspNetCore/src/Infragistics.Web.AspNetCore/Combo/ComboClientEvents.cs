namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Combo (igCombo widget)
    /// </summary>
    public static class ComboClientEvents
    {
        ///<summary>
        ///Event which is raised after rendering of the combo completes.
        ///Function takes arguments evt and ui.
        ///Use ui.owner to get a reference to the combo performing rendering.
        ///Use ui.element to get a reference to the main/top combo element.
        /// </summary>
        public const string Rendered = "rendered";
        /// <summary>
        /// Event which is raised before data binding.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to igCombo.<br></br>
        /// Use ui.dataSource to obtain reference to instance of $.ig.DataSource used by combo.
        /// </summary>
        public const string DataBinding = "dataBinding";
        /// <summary>
        /// Event which is raised after data binding is complete.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to obtain reference to igCombo performing the data binding.
        /// Use ui.dataView to get a reference to the data igCombo is databound to.
        /// Use ui.success to see if the databinding was performed correctly.
        /// Use ui.errorMessage to get the error message if the databinding failed.
        /// </summary>
        public const string DataBound = "dataBound";
        /// <summary>
        /// Event which is raised before data filtering.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.expression to obtain reference to array which contains expressions supported by $.ig.DataSource.
        /// Each expression-item contains following members: fieldName (textKey), cond (filteringCondition), expr (value/string to filter).
        /// </summary>
        public const string Filtering = "filtering";
        /// <summary>
        /// Event which is raised after filtering.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.expression to obtain reference to array which contains expressions supported by $.ig.DataSource.
        /// Each expression-item contains following members: fieldName (textKey), cond (filteringCondition), expr (value/string to filter).
        /// </summary>
        public const string Filtered = "filtered";
        /// <summary>
        /// Event which is raised before rendering of the combo items is performed.
        /// Function takes arguments evt and ui. Use ui.owner to get a reference to the combo performing rendering.
        /// </summary>
        public const string ItemsRendering = "itemsRendering";
        /// <summary>
        /// Event which is raised after rendering of the combo items completes.
        /// Function takes arguments evt and ui.
        /// Use ui.owner to get a reference to the combo performing rendering.
        /// Use ui.items to get a reference to the items rendered.
        /// </summary>
        public const string ItemsRendered = "itemsRendered";
        /// <summary>
        /// Event which is raised before drop-down list is opened.
        /// Return false in order to cancel drop-down action.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        public const string DropDownOpening = "dropDownOpening";
        /// <summary>
        /// Event which is raised after drop-down list was opened.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        public const string DropDownOpened = "dropDownOpened";
        /// <summary>
        /// Event which is raised before drop-down list is closed.
        /// Return false in order to cancel hide action.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        public const string DropDownClosing = "dropDownClosing";
        /// <summary>
        /// Event which is raised after drop-down list was closed.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.element to obtain reference to jquery DOM element which represents container of list.
        /// </summary>
        public const string DropDownClosed = "dropDownClosed";
        /// <summary>
        /// Event which is raised before selection change.
        /// Return false in order to cancel change.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.items to obtain reference to array of new selected items. That can be null.
        /// Use ui.oldItems to obtain reference to array of old selected items. That can be null.
        /// </summary>
        public const string SelectionChanging = "selectionChanging";
        /// <summary>
        /// Event which is raised after selection change.
        /// Function takes arguments evt and ui.
        /// Use evt.originalEvent to obtain reference to event of browser. That can be null.
        /// Use ui.owner to obtain reference to igCombo.
        /// Use ui.items to obtain reference to array of new selected items. That can be null.
        /// Use ui.oldItems to obtain reference to array of old selected items. That can be null.
        /// </summary>
        public const string SelectionChanged = "selectionChanged";
    }
}