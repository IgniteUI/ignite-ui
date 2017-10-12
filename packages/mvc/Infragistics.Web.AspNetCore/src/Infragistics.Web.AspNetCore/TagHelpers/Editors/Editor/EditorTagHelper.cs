using Infragistics.Web.Mvc.TagHelpers.Combo;
using Infragistics.Web.Mvc.TagHelpers.Editors.CheckboxEditor;
using Infragistics.Web.Mvc.TagHelpers.Editors.DateEditor;
using Infragistics.Web.Mvc.TagHelpers.Editors.NumericEditor;
using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.Editor
{
    [HtmlTargetElement(Constants.EditorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class EditorTagHelper : BaseTagHelper
    {
        public EditorTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        /// <summary>
        /// The model, which the editor will bound
        /// </summary>
        public ModelExpression For { get; set; }

        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; private set; }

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

            if (this.For == null)
            {
                throw new ArgumentNullException(nameof(this.For));
            }

            string type = string.Empty, id = string.Empty;
            type = InfragisticsSuite<EditorTagHelper>.TryEvaluateType(this.For.Metadata);

            if (type != null)
            {
                ProcessEditorByType(this.HtmlAttributes, type, context, output);
            }
            else
            {
                throw new NotSupportedException(type);
            }
        }

        private async void ProcessEditorByType(IDictionary<string, object> htmlAttributes, string type, TagHelperContext context, TagHelperOutput output)
        {

            switch (type)
            {
                case "Date":
                case "DateTime":
                    var dateEditorTagHelper = new DateEditorTagHelper(this.HtmlHelper);
                    dateEditorTagHelper.For = this.For;
                    dateEditorTagHelper.ViewContext = this.ViewContext;
                    await dateEditorTagHelper.ProcessAsync(context, output);
                    break;
                case "Numeric":
                    var numericEditorTagHelper = new NumericEditorTagHelper(this.HtmlHelper);
                    numericEditorTagHelper.For = this.For;
                    numericEditorTagHelper.ViewContext = this.ViewContext;
                    await numericEditorTagHelper.ProcessAsync(context, output);
                    break;
                case "Bool":
                    var checkboxEditorTagHelper = new CheckboxEditorTagHelper(this.HtmlHelper);
                    checkboxEditorTagHelper.For = this.For;
                    checkboxEditorTagHelper.ViewContext = this.ViewContext;
                    await checkboxEditorTagHelper.ProcessAsync(context, output);
                    break;
                case "Text":
                    var textEditorTagHelper = new TextEditorTagHelper(this.HtmlHelper);
                    textEditorTagHelper.For = this.For;
                    textEditorTagHelper.ViewContext = this.ViewContext;
                    await textEditorTagHelper.ProcessAsync(context, output);
                    break;
                case "Collection":
                    var comboTagHelper = new ComboTagHelper(this.HtmlHelper);
                    comboTagHelper.For = this.For;
                    comboTagHelper.ViewContext = this.ViewContext;
                    await comboTagHelper.ProcessAsync(context, output);
                    break;
                default:
                    return;
            }
        }
    }
}
