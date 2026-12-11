using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.CheckboxEditor
{
    [HtmlTargetElement(Constants.CheckboxEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.CheckboxEditorValidatorTagHelper.ElementName)]
    public class CheckboxEditorTagHelper : CheckBoxEditorModel
    {
        public CheckboxEditorTagHelper(IHtmlHelper htmlHelper) : 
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.FocusEventAttributeName)]
        public string Focus
        {
            get
            {
                return _focus;
            }
            set
            {
                _focus = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.Focus, _focus);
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.BlurEventAttributeName)]
        public string Blur
        {
            get
            {
                return _blur;
            }
            set
            {
                _blur = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.Blur, _blur);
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.MouseDownEventAttributeName)]
        public string MouseDown
        {
            get
            {
                return _mouseDown;
            }
            set
            {
                _mouseDown = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.MouseDown, _mouseDown);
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.MouseUpEventAttributeName)]
        public string MouseUp
        {
            get
            {
                return _mouseUp;
            }
            set
            {
                _mouseUp = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.MouseUp, _mouseUp);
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.MouseMoveEventAttributeName)]
        public string MouseMove
        {
            get
            {
                return _mouseMove;
            }
            set
            {
                _mouseMove = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.MouseMove, _mouseMove);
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.MouseOverEventAttributeName)]
        public string MouseOver
        {
            get
            {
                return _mouseOver;
            }
            set
            {
                _mouseOver = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.MouseOver, _mouseOver);
            }
        }

        private string _mouseOut;

        /// <summary>
        /// Event which is raised on mouseout at any part of editor including drop-down list.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.element to obtain a reference to the event target.</para>
        /// Use ui.editorInput to get a reference to the editor field.
        /// </summary>
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.MouseOutEventAttributeName)]
        public string MouseOut
        {
            get
            {
                return _mouseOut;
            }
            set
            {
                _mouseOut = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.MouseOut, _mouseOut);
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.KeyDownEventAttributeName)]
        public string KeyDown
        {
            get
            {
                return _keyDown;
            }
            set
            {
                _keyDown = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.KeyDown, _keyDown);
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
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.KeyPressEventAttributeName)]
        public string KeyPress
        {
            get
            {
                return _keyPress;
            }
            set
            {
                _keyPress = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.KeyPress, _keyPress);
            }
        }

        private string _keyUp;

        /// <summary>
        /// Event which is raised on keyup event.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// Use ui.key to obtain value of keyCode.
        /// </summary>
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.KeyUpEventAttributeName)]
        public string KeyUp
        {
            get
            {
                return _keyUp;
            }
            set
            {
                _keyUp = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.KeyUp, _keyUp);
            }
        }

        private string _valueChanging;

        /// <summary>
        /// Event which is raised before value in editor was changed.
        /// Return false in order to cancel change.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.newValue to obtain the new value.</para>
        /// <para>Use ui.newState to obtain the new state.</para>
        /// <para>Use ui.oldValue to obtain the old value.</para>
        /// <para>Use ui.oldState to obtain the old state.</para>
        /// <para>Use ui.element to obtain reference to the DOM element.</para>
        /// Use ui.editorInput obtain reference to the editor input.
        /// </summary>
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.ValueChangingEventAttributeName)]
        public string ValueChanging
        {
            get
            {
                return _valueChanging;
            }
            set
            {
                _valueChanging = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.ValueChanging, _valueChanging);
            }
        }

        private string _valueChanged;

        /// <summary>
        /// Event which is raised after value in editor was changed.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to obtain reference to igEditor.</para>
        /// <para>Use ui.newValue to obtain the new value.</para>
        /// <para>Use ui.newState to obtain the new state.</para>
        /// <para>Use ui.element to obtain reference to the DOM element.</para>
        /// Use ui.editorInput obtain reference to the editor input.
        /// </summary>
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.ValueChangedEventAttributeName)]
        public string ValueChanged
        {
            get
            {
                return _valueChanged;
            }
            set
            {
                _valueChanged = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.ValueChanged, _valueChanged);
            }
        }

        private string _rendering;

        /// <summary>
        /// Event which is raised before rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.RenderingEventAttributeName)]
        public string Rendering
        {
            get
            {
                return _rendering;
            }
            set
            {
                _rendering = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.Rendering, _rendering);
            }
        }

        private string _rendered;

        /// <summary>
        /// Event which is raised after rendering of the editor completes.
        /// Function takes arguments evt and ui.
        /// <para>Use ui.owner to get a reference to the editor performing rendering.</para>
        /// Use ui.element to get a reference to the editor element.
        /// </summary>
        [HtmlAttributeName(Constants.CheckboxEditorTagHelper.RenderedEventAttributeName)]
        public string Rendered
        {
            get
            {
                return _rendered;
            }
            set
            {
                _rendered = value;
                ClientEvents.Add(CheckBoxEditorClientEvents.Rendered, _rendered);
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

            context.Items.Add<CheckboxEditorTagHelper>(this);
            await output.GetChildContentAsync();

            this.HtmlAttributes = this.GetCustomAttributes(output);

            if (this.For != null)
            {
                this.AssociateWithModel();
            }

            var renderer = new BaseEditorRenderer<CheckBoxEditorModel>(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }

        /// <summary>
        /// Binding the the checkbox editor to the model
        /// </summary>
        private void AssociateWithModel()
        {
            this.Value = this.For.Model is bool ? this.For.Model : null;

            this.InputName = this.For.Name;

            var metadata = this.For.Metadata;

            if (metadata != null && metadata.IsNullableValueType)
            {
                this.AllowNullValue = true;
            }

            InfragisticsSuite<CheckboxEditorTagHelper>.AdjustForDataAnnotationsBase(this.HtmlHelper, this, metadata.DisplayName,
                true, false, false, metadata);
        }
    }
}
