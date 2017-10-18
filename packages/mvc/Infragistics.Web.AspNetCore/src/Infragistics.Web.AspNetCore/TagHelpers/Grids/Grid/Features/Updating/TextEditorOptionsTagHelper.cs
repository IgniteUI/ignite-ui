using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.TextEditorOptionsTagHelper.ElementName,
        ParentTag = Constants.UpdatingColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Editors.TextEditor.Constants.TextEditorValidatorOptionsTagHelper.ElementName,
        Editors.Editor.Constants.EditorLocaleOptionsTagHelper.ElementName)]
    public class TextEditorOptionsTagHelper : TextEditorTagHelper
    {
        public TextEditorOptionsTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }

        /// <summary>
        /// Hiding property, since For is not supported for grid
        /// </summary>
        [HtmlAttributeNotBound]
        public new ModelExpression For { get; set; }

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

            context.Items.Add<TextEditorTagHelper>(this);
            context.Items.Add<TextEditorModel>(this);
            await output.GetChildContentAsync();

            context.Items.Get<UpdatingColumnSettingTagHelper>().TextEditorOptions = this;
            output.SuppressOutput();
        }
    }
}
