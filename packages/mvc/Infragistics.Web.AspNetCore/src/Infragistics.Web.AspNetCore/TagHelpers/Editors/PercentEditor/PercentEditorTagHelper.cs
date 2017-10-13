using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.PercentEditor
{
    /// <summary>
    /// Class processing percent editor TagHelper.
    /// </summary>
    [HtmlTargetElement(Constants.PercentEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.PercentEditorValidatorOptionsTagHelper.ElementName,
        Editor.Constants.EditorLocaleOptionsTagHelper.ElementName)]
    public class PercentEditorTagHelper : PercentEditorModel
    {
        public PercentEditorTagHelper(IHtmlHelper htmlHelper) : base(htmlHelper)
        {

        }

        #region Event Mappings
        private string _focus;

        /// <summary>
        /// Event which is raised when input field of editor gets focus.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.FocusEventAttributeName)]
        public string Focus
        {
            get
            {
                return _focus;
            }
            set
            {
                _focus = value;
                ClientEvents.Add(PercentEditorClientEvents.Focus, _focus);
            }
        }

        private string _blur;

        /// <summary>
        /// Event which is raised when input field of editor loses focus.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.BlurEventAttributeName)]
        public string Blur
        {
            get
            {
                return _blur;
            }
            set
            {
                _blur = value;
                ClientEvents.Add(PercentEditorClientEvents.Blur, _blur);
            }
        }

        private string _mouseDown;

        /// <summary>
        /// Event which is raised on mousedown event.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.MouseDownEventAttributeName)]
        public string MouseDown
        {
            get
            {
                return _mouseDown;
            }
            set
            {
                _mouseDown = value;
                ClientEvents.Add(PercentEditorClientEvents.MouseDown, _mouseDown);
            }
        }

        private string _mouseUp;

        /// <summary>
        /// Event which is raised on mouseup event.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.MouseUpEventAttributeName)]
        public string MouseUp
        {
            get
            {
                return _mouseUp;
            }
            set
            {
                _mouseUp = value;
                ClientEvents.Add(PercentEditorClientEvents.MouseUp, _mouseUp);
            }
        }

        private string _mouseMove;

        /// <summary>
        /// Event which is raised on mousemove at any part of editor including drop-down list.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.MouseMoveEventAttributeName)]
        public string MouseMove
        {
            get
            {
                return _mouseMove;
            }
            set
            {
                _mouseMove = value;
                ClientEvents.Add(PercentEditorClientEvents.MouseMove, _mouseMove);
            }
        }

        private string _mouseOver;

        /// <summary>
        /// Event which is raised on mouseover at any part of editor including drop-down list.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.MouseOverEventAttributeName)]
        public string MouseOver
        {
            get
            {
                return _mouseOver;
            }
            set
            {
                _mouseOver = value;
                ClientEvents.Add(PercentEditorClientEvents.MouseOver, _mouseOver);
            }
        }

        private string _mouseOut;

        /// <summary>
        /// Event which is raised on mouseout at any part of editor including drop-down list.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.MouseOutEventAttributeName)]
        public string MouseOut
        {
            get
            {
                return _mouseOut;
            }
            set
            {
                _mouseOut = value;
                ClientEvents.Add(PercentEditorClientEvents.MouseOut, _mouseOut);
            }
        }

        private string _keyDown;

        /// <summary>
        /// Event which is raised on keydown event.
        /// Return false in order to cancel key action.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// Use ui.key to obtain value of keyCode.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.KeyDownEventAttributeName)]
        public string KeyDown
        {
            get
            {
                return _keyDown;
            }
            set
            {
                _keyDown = value;
                ClientEvents.Add(PercentEditorClientEvents.KeyDown, _keyDown);
            }
        }

        private string _keyPress;

        /// <summary>
        /// Event which is raised on keypress event.
        /// Return false in order to cancel key action.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// Use ui.key to obtain value of keyCode.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.KeyPressEventAttributeName)]
        public string KeyPress
        {
            get
            {
                return _keyPress;
            }
            set
            {
                _keyPress = value;
                ClientEvents.Add(PercentEditorClientEvents.KeyPress, _keyPress);
            }
        }

        private string _keyUp;

        /// <summary>
        /// Event which is raised on keyup event.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// Use ui.key to obtain value of keyCode.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.KeyUpEventAttributeName)]
        public string KeyUp
        {
            get
            {
                return _keyUp;
            }
            set
            {
                _keyUp = value;
                ClientEvents.Add(PercentEditorClientEvents.KeyUp, _keyUp);
            }
        }

        private string _valueChanging;

        /// <summary>
        /// Event which is raised before the editor value is changed.
        /// Return false in order to cancel change.
        /// It can be raised after loosing focus or on spin events.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.newValue to obtain the new value.</para>
        /// <para>Use ui.oldValue to obtain the old value.</para>
        /// Use ui.editorInput to obtain reference to the editor input.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.ValueChangingEventAttributeName)]
        public string ValueChanging
        {
            get
            {
                return _valueChanging;
            }
            set
            {
                _valueChanging = value;
                ClientEvents.Add(PercentEditorClientEvents.ValueChanging, _valueChanging);
            }
        }

        private string _valueChanged;

        /// <summary>
        /// Event which is raised after the editor value is changed. It can be raised after loosing focus or on spin events.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.newValue to obtain the new value.</para>
        /// <para>Use ui.originalValue to obtain the original value.</para>
        /// Use ui.editorInput to obtain reference to the editor input.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.ValueChangedEventAttributeName)]
        public string ValueChanged
        {
            get
            {
                return _valueChanged;
            }
            set
            {
                _valueChanged = value;
                ClientEvents.Add(PercentEditorClientEvents.ValueChanged, _valueChanged);
            }
        }

        private string _rendering;

        /// <summary>
        /// Event which is raised before rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get
            {
                return _rendering;
            }
            set
            {
                _rendering = value;
                ClientEvents.Add(PercentEditorClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event which is raised after rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get
            {
                return _rendered;
            }
            set
            {
                _rendered = value;
                ClientEvents.Add(PercentEditorClientEvents.Rendered, _rendered);
            }
        }

        private string _textChanged;

        /// <summary>
        /// Event which is raised after text in the editor was changed.
        /// It can be raised when keyUp event occurs, or when the clear button is clicked or when an item from a list is selected.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.text to obtain new text</para>
        /// Use ui.oldText to obtain the old text.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.TextChangedEventAttributeName)]
        public string TextChanged
        {
            get
            {
                return _textChanged;
            }
            set
            {
                _textChanged = value;
                ClientEvents.Add(PercentEditorClientEvents.TextChanged, _textChanged);
            }
        }

        private string _dropDownListOpening;

        /// <summary>
        /// Event which is raised when the drop down is opening.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.editorInput to obtain reference to the editable input</para>
        /// Use ui.list to obtain reference to the list contaier.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.DropDownListOpeningEventAttributeName)]
        public string DropDownListOpening
        {
            get
            {
                return _dropDownListOpening;
            }
            set
            {
                _dropDownListOpening = value;
                ClientEvents.Add(PercentEditorClientEvents.DropDownListOpening, _dropDownListOpening);
            }
        }

        private string _dropDownListOpened;

        /// <summary>
        /// Event which is raised after the drop down is opened.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.editorInput to obtain reference to the editable input</para>
        /// Use ui.list to obtain reference to the list contaier.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.DropDownListOpenedEventAttributeName)]
        public string DropDownListOpened
        {
            get
            {
                return _dropDownListOpened;
            }
            set
            {
                _dropDownListOpened = value;
                ClientEvents.Add(PercentEditorClientEvents.DropDownListOpened, _dropDownListOpened);
            }
        }

        private string _dropDownListClosing;

        /// <summary>
        /// Event which is raised when the drop down is closing.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.editorInput to obtain reference to the editable input</para>
        /// Use ui.list to obtain reference to the list contaier.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.DropDownListClosingEventAttributeName)]
        public string DropDownListClosing
        {
            get
            {
                return _dropDownListClosing;
            }
            set
            {
                _dropDownListClosing = value;
                ClientEvents.Add(PercentEditorClientEvents.DropDownListClosing, _dropDownListClosing);
            }
        }

        private string _dropDownListClosed;

        /// <summary>
        /// Event which is raised after the drop down is closed.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.editorInput to obtain reference to the editable input</para>
        /// Use ui.list to obtain reference to the list contaier.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.DropDownListClosedEventAttributeName)]
        public string DropDownListClosed
        {
            get
            {
                return _dropDownListClosed;
            }
            set
            {
                _dropDownListClosed = value;
                ClientEvents.Add(PercentEditorClientEvents.DropDownListClosed, _dropDownListClosed);
            }
        }

        private string _dropDownItemSelecting;

        /// <summary>
        /// Event which is raised when an item in the drop down list is being selected.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.editorInput to obtain reference to the editable input</para>
        /// <para>Use ui.list to obtain reference to the list contaier.</para>
        /// Use ui.item to obtain reference to the list item which is about to be selected.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.DropDownItemSelectingEventAttributeName)]
        public string DropDownItemSelecting
        {
            get
            {
                return _dropDownItemSelecting;
            }
            set
            {
                _dropDownItemSelecting = value;
                ClientEvents.Add(PercentEditorClientEvents.DropDownItemSelecting, _dropDownItemSelecting);
            }
        }

        private string _dropDownItemSelected;

        /// <summary>
        /// Event which is raised after an item in the drop down list is selected.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.editorInput to obtain reference to the editable input</para>
        /// <para>Use ui.list to obtain reference to the list contaier.</para>
        /// Use ui.item to obtain reference to the list item which is selected.
        /// </summary>
        [HtmlAttributeName(Constants.PercentEditorTagHelper.DropDownItemSelectedEventAttributeName)]
        public string DropDownItemSelected
        {
            get
            {
                return _dropDownItemSelected;
            }
            set
            {
                _dropDownItemSelected = value;
                ClientEvents.Add(PercentEditorClientEvents.DropDownItemSelected, _dropDownItemSelected);
            }
        }

        #endregion


        /// <summary>
        /// The model, which the percent editor will bound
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
            context.Items.Add<PercentEditorTagHelper>(this);
            context.Items.Add<TextEditorModel>(this);
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            if (this.For != null)
            {
                this.AssociateWithModel();
            }

            var renderer = new BaseEditorRenderer<PercentEditorModel>(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }

        /// <summary>
        /// Binding the percent editor to the model
        /// </summary>
        private void AssociateWithModel()
        {
            if (this.For == null)
            {
                throw new ArgumentNullException(nameof(this.For));
            }

            this.InputName = this.For.Name;

            var metadata = this.For.Metadata;

            string convertedValue;

            if (ConvertUtils.TryChangeType(this.For.Model, out convertedValue))
            {
                this.Value = convertedValue;
            }

            InfragisticsSuite<PercentEditorTagHelper>.AdjustForDataAnnotationsBase(this.HtmlHelper, this, metadata.DisplayName,
                true, true, false, metadata);
        }
    }
}
