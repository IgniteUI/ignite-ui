using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.DateEditor
{
    [HtmlTargetElement(Constants.DateEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.DateEditorValidatorOptionsTagHelper.ElementName,
        Editor.Constants.EditorLocaleOptionsTagHelper.ElementName)]
    public class DateEditorTagHelper : DateEditorModel
    {
        public DateEditorTagHelper(IHtmlHelper htmlHelper) :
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.FocusEventAttributeName)]
        public string Focus
        {
            get
            {
                return _focus;
            }
            set
            {
                _focus = value;
                ClientEvents.Add(DateEditorClientEvents.Focus, _focus);
            }
        }

        private string _blur;

        /// <summary>
        /// Event which is raised when input field of editor loses focus.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a refhgerence to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.DateEditorTagHelper.BlurEventAttributeName)]
        public string Blur
        {
            get
            {
                return _blur;
            }
            set
            {
                _blur = value;
                ClientEvents.Add(DateEditorClientEvents.Blur, _blur);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.MouseDownEventAttributeName)]
        public string MouseDown
        {
            get
            {
                return _mouseDown;
            }
            set
            {
                _mouseDown = value;
                ClientEvents.Add(DateEditorClientEvents.MouseDown, _mouseDown);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.MouseUpEventAttributeName)]
        public string MouseUp
        {
            get
            {
                return _mouseUp;
            }
            set
            {
                _mouseUp = value;
                ClientEvents.Add(DateEditorClientEvents.MouseUp, _mouseUp);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.MouseMoveEventAttributeName)]
        public string MouseMove
        {
            get
            {
                return _mouseMove;
            }
            set
            {
                _mouseMove = value;
                ClientEvents.Add(DateEditorClientEvents.MouseMove, _mouseMove);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.MouseOverEventAttributeName)]
        public string MouseOver
        {
            get
            {
                return _mouseOver;
            }
            set
            {
                _mouseOver = value;
                ClientEvents.Add(DateEditorClientEvents.MouseOver, _mouseOver);
            }
        }

        private string _mouseOut;

        /// <summary>
        /// Event which is raised on mouseout at any part of editor including drop-down list.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.DateEditorTagHelper.MouseOutEventAttributeName)]
        public string MouseOut
        {
            get
            {
                return _mouseOut;
            }
            set
            {
                _mouseOut = value;
                ClientEvents.Add(DateEditorClientEvents.MouseOut, _mouseOut);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.KeyDownEventAttributeName)]
        public string KeyDown
        {
            get
            {
                return _keyDown;
            }
            set
            {
                _keyDown = value;
                ClientEvents.Add(DateEditorClientEvents.KeyDown, _keyDown);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.KeyPressEventAttributeName)]
        public string KeyPress
        {
            get
            {
                return _keyPress;
            }
            set
            {
                _keyPress = value;
                ClientEvents.Add(DateEditorClientEvents.KeyPress, _keyPress);
            }
        }

        private string _keyUp;

        /// <summary>
        /// Event which is raised on keyup event.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// Use ui.key to obtain value of keyCode.
        /// </summary>
        [HtmlAttributeName(Constants.DateEditorTagHelper.KeyUpEventAttributeName)]
        public string KeyUp
        {
            get
            {
                return _keyUp;
            }
            set
            {
                _keyUp = value;
                ClientEvents.Add(DateEditorClientEvents.KeyUp, _keyUp);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.ValueChangingEventAttributeName)]
        public string ValueChanging
        {
            get
            {
                return _valueChanging;
            }
            set
            {
                _valueChanging = value;
                ClientEvents.Add(DateEditorClientEvents.ValueChanging, _valueChanging);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.ValueChangedEventAttributeName)]
        public string ValueChanged
        {
            get
            {
                return _valueChanged;
            }
            set
            {
                _valueChanged = value;
                ClientEvents.Add(DateEditorClientEvents.ValueChanged, _valueChanged);
            }
        }

        private string _rendering;

        /// <summary>
        /// Event which is raised before rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.DateEditorTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get
            {
                return _rendering;
            }
            set
            {
                _rendering = value;
                ClientEvents.Add(DateEditorClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event which is raised after rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.DateEditorTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get
            {
                return _rendered;
            }
            set
            {
                _rendered = value;
                ClientEvents.Add(DateEditorClientEvents.Rendered, _rendered);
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
        [HtmlAttributeName(Constants.DateEditorTagHelper.TextChangedEventAttributeName)]
        public string TextChanged
        {
            get
            {
                return _textChanged;
            }
            set
            {
                _textChanged = value;
                ClientEvents.Add(DateEditorClientEvents.TextChanged, _textChanged);
            }
        }
        #endregion


        /// <summary>
        /// The model, which the date editor will bound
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

            context.Items.Add<DateEditorTagHelper>(this);
            context.Items.Add<TextEditorModel>(this);
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            if (this.For != null)
            {
                this.AssociateWithModel();
            }

            var renderer = new BaseEditorRenderer<DateEditorTagHelper>(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }

        /// <summary>
        /// Binding the the combo to the model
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

            InfragisticsSuite<DateEditorTagHelper>.AdjustForDataAnnotationsBase(this.HtmlHelper, this, metadata.DisplayName,
                true, false, false, metadata);
        }
    }
}
