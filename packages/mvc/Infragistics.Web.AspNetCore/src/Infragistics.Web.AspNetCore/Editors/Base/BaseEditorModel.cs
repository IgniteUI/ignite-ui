using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing base options available for the igEditors.
    /// </summary>
    public abstract class BaseEditorModel : LocalizationBaseModel
    {
        internal BaseEditorModel() { }

        public BaseEditorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        /// <summary>
        /// Sets the ID of the editor.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets the name of the HTML input used to store and submit the editor value. Optional.
        /// <p class="body">Will override the existing name attribute if intialized on an input.</p>
        /// </summary>
        public string InputName { get; set; }

        /// <summary>
        /// Sets initial width of editor.
        /// <p class="body">Number and valid html size-units can be used.</p>
        /// </summary>
        public string Width
        {
            get { return this.GetString("width"); }
            set { this.SetString("width", value); }
        }

        /// <summary>
        /// Sets initial height of editor.
        /// <p class="body">Number and valid html size-units can be used.</p>
        /// </summary>
        public string Height
        {
            get { return this.GetString("height"); }
            set { this.SetString("height", value); }
        }

        /// <summary>
        /// Gets sets value in editor. The effect of setting/getting that option depends on type of editor and on dataMode options.
        /// That can be string, number or Date depending on type of editor.
        /// </summary>
        public virtual object Value
        {
            get
            {
                var val = this.GetValue<object>("value");
                if (val is string)
                {
                    val = this.FilterEscapeInValue((string)val, false);
                }
                return val;
            }
            set
            {
                if (value is string)
                {
                    value = this.FilterEscapeInValue((string)value, true);
                   if (value.ToString().Contains("script>"))
                    {
                        // https://html.spec.whatwg.org/multipage/scripting.html#restrictions-for-contents-of-script-elements
                        value = value.ToString().Replace("</script", "<\\/script")
                            .Replace("<!--", "<\\!--")
                            .Replace("<script", "<\\script");
                    }
                }

                if (value is long || value is ulong)
                {
                    value = value.ToString();
                }

                this.SetValue<object>("value", value);
            }
        }

        /// <summary>
        /// Gets sets value in tabIndex for editor.
        /// </summary>
        public int? TabIndex
        {
            get { return this.GetInt("tabIndex"); }
            set { this.SetInt("tabIndex", value); }
        }

        /// <summary>
        /// Sets gets ability to prevent null value.
        /// If that option is false, and editor has no value, then value is set to an empty string.
        /// </summary>
        public bool AllowNullValue
        {
            get { return this.GetValue<bool>("allowNullValue"); }
            set { this.SetValue<bool>("allowNullValue", value); }
        }

        /// <summary>
        /// Sets gets the representation of null value. Can be either string or numeric. Default is null.
        /// </summary>
        public object NullValue
        {
            get { return this.GetValue<object>("nullValue"); }
            set { this.SetValue<object>("nullValue", value); }
        }

        /// <summary>
        /// Sets the readonly attribute. Does not allow editing. Disables all the buttons and iteracitons applied.
        /// <p class="body">On submit the current value is sent into the request.</p>
        /// </summary>
        public bool ReadOnly
        {
            get { return this.GetValue<bool>("readOnly"); }
            set { this.SetValue<bool>("readOnly", value); }
        }

        /// <summary>
        /// Sets the disabled attribute.Does not allow editing. Disables all the buttons and iteracitons applied.
        /// <p class="body">On submit the current value is not sent into the request.</p>
        /// </summary>
        public bool Disabled
        {
            get { return this.GetValue<bool>("disabled"); }
            set { this.SetValue<bool>("disabled", value); }
        }

        /// <summary>
        /// Sets options supported by the igValidator widget.
        /// </summary>
        [HtmlAttributeNotBound]
        public EditorValidatorOptions ValidatorOptions
		{
            get { return GetModel<EditorValidatorOptions>("validatorOptions"); }
			set { SetModel("validatorOptions", value); }
		}

        /// <summary>
        /// Sets custom attributes for main html element used by control
        /// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value).</p>
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// The name of the widget to be instantiated.
        /// </summary>
        public abstract string WidgetName { get; }
        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="ID"/> option is not set.
        /// </summary>
        public abstract string WidgetIdBase { get; }
    }
}