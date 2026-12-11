using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.NumericEditor
{
    [HtmlTargetElement(Constants.NumericEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.NumericEditorValidatorOptionsTagHelper.ElementName,
        Editor.Constants.EditorLocaleOptionsTagHelper.ElementName)]
    public class NumericEditorTagHelper : NumericEditorModel
    {
        public NumericEditorTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.FocusEventAttributeName)]
        public string Focus
        {
            get
            {
                return _focus;
            }
            set
            {
                _focus = value;
                ClientEvents.Add(NumericEditorClientEvents.Focus, _focus);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.BlurEventAttributeName)]
        public string Blur
        {
            get
            {
                return _blur;
            }
            set
            {
                _blur = value;
                ClientEvents.Add(NumericEditorClientEvents.Blur, _blur);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.MouseDownEventAttributeName)]
        public string MouseDown
        {
            get
            {
                return _mouseDown;
            }
            set
            {
                _mouseDown = value;
                ClientEvents.Add(NumericEditorClientEvents.MouseDown, _mouseDown);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.MouseUpEventAttributeName)]
        public string MouseUp
        {
            get
            {
                return _mouseUp;
            }
            set
            {
                _mouseUp = value;
                ClientEvents.Add(NumericEditorClientEvents.MouseUp, _mouseUp);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.MouseMoveEventAttributeName)]
        public string MouseMove
        {
            get
            {
                return _mouseMove;
            }
            set
            {
                _mouseMove = value;
                ClientEvents.Add(NumericEditorClientEvents.MouseMove, _mouseMove);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.MouseOverEventAttributeName)]
        public string MouseOver
        {
            get
            {
                return _mouseOver;
            }
            set
            {
                _mouseOver = value;
                ClientEvents.Add(NumericEditorClientEvents.MouseOver, _mouseOver);
            }
        }

        private string _mouseOut;

        /// <summary>
        /// Event which is raised on mouseout at any part of editor including drop-down list.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.NumericEditorTagHelper.MouseOutEventAttributeName)]
        public string MouseOut
        {
            get
            {
                return _mouseOut;
            }
            set
            {
                _mouseOut = value;
                ClientEvents.Add(NumericEditorClientEvents.MouseOut, _mouseOut);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.KeyDownEventAttributeName)]
        public string KeyDown
        {
            get
            {
                return _keyDown;
            }
            set
            {
                _keyDown = value;
                ClientEvents.Add(NumericEditorClientEvents.KeyDown, _keyDown);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.KeyPressEventAttributeName)]
        public string KeyPress
        {
            get
            {
                return _keyPress;
            }
            set
            {
                _keyPress = value;
                ClientEvents.Add(NumericEditorClientEvents.KeyPress, _keyPress);
            }
        }

        private string _keyUp;

        /// <summary>
        /// Event which is raised on keyup event.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// Use ui.key to obtain value of keyCode.
        /// </summary>
        [HtmlAttributeName(Constants.NumericEditorTagHelper.KeyUpEventAttributeName)]
        public string KeyUp
        {
            get
            {
                return _keyUp;
            }
            set
            {
                _keyUp = value;
                ClientEvents.Add(NumericEditorClientEvents.KeyUp, _keyUp);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.ValueChangingEventAttributeName)]
        public string ValueChanging
        {
            get
            {
                return _valueChanging;
            }
            set
            {
                _valueChanging = value;
                ClientEvents.Add(NumericEditorClientEvents.ValueChanging, _valueChanging);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.ValueChangedEventAttributeName)]
        public string ValueChanged
        {
            get
            {
                return _valueChanged;
            }
            set
            {
                _valueChanged = value;
                ClientEvents.Add(NumericEditorClientEvents.ValueChanged, _valueChanged);
            }
        }

        private string _rendering;

        /// <summary>
        /// Event which is raised before rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.NumericEditorTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get
            {
                return _rendering;
            }
            set
            {
                _rendering = value;
                ClientEvents.Add(NumericEditorClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event which is raised after rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.NumericEditorTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get
            {
                return _rendered;
            }
            set
            {
                _rendered = value;
                ClientEvents.Add(NumericEditorClientEvents.Rendered, _rendered);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.TextChangedEventAttributeName)]
        public string TextChanged
        {
            get
            {
                return _textChanged;
            }
            set
            {
                _textChanged = value;
                ClientEvents.Add(NumericEditorClientEvents.TextChanged, _textChanged);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.DropDownListOpeningEventAttributeName)]
        public string DropDownListOpening
        {
            get
            {
                return _dropDownListOpening;
            }
            set
            {
                _dropDownListOpening = value;
                ClientEvents.Add(NumericEditorClientEvents.DropDownListOpening, _dropDownListOpening);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.DropDownListOpenedEventAttributeName)]
        public string DropDownListOpened
        {
            get
            {
                return _dropDownListOpened;
            }
            set
            {
                _dropDownListOpened = value;
                ClientEvents.Add(NumericEditorClientEvents.DropDownListOpened, _dropDownListOpened);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.DropDownListClosingEventAttributeName)]
        public string DropDownListClosing
        {
            get
            {
                return _dropDownListClosing;
            }
            set
            {
                _dropDownListClosing = value;
                ClientEvents.Add(NumericEditorClientEvents.DropDownListClosing, _dropDownListClosing);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.DropDownListClosedEventAttributeName)]
        public string DropDownListClosed
        {
            get
            {
                return _dropDownListClosed;
            }
            set
            {
                _dropDownListClosed = value;
                ClientEvents.Add(NumericEditorClientEvents.DropDownListClosed, _dropDownListClosed);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.DropDownItemSelectingEventAttributeName)]
        public string DropDownItemSelecting
        {
            get
            {
                return _dropDownItemSelecting;
            }
            set
            {
                _dropDownItemSelecting = value;
                ClientEvents.Add(NumericEditorClientEvents.DropDownItemSelecting, _dropDownItemSelecting);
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
        [HtmlAttributeName(Constants.NumericEditorTagHelper.DropDownItemSelectedEventAttributeName)]
        public string DropDownItemSelected
        {
            get
            {
                return _dropDownItemSelected;
            }
            set
            {
                _dropDownItemSelected = value;
                ClientEvents.Add(NumericEditorClientEvents.DropDownItemSelected, _dropDownItemSelected);
            }
        }

        #endregion


        /// <summary>
        /// The model, which the checkbox editor will bound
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

            context.Items.Add<NumericEditorTagHelper>(this);
            context.Items.Add<TextEditorModel>(this);
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            if (this.For != null)
            {
                this.AssociateWithModel();
            }

            var renderer = new BaseEditorRenderer<NumericEditorTagHelper>(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }

        /// <summary>
        /// Binding the the numeric editor to the model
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

            InfragisticsSuite<NumericEditorTagHelper>.AdjustForDataAnnotationsBase(this.HtmlHelper, this, metadata.DisplayName,
                true, true, false, metadata);
        }
    }
}
