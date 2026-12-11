using Infragistics.Web.Mvc.TagHelpers.Editors.MaskEditor;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.MaskEditorOptionsTagHelper.ElementName, 
        ParentTag = Constants.UpdatingColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Editors.MaskEditor.Constants.MaskEditorValidatorOptionsTagHelper.ElementName,
        Editors.Editor.Constants.EditorLocaleOptionsTagHelper.ElementName)]
    public class MaskEditorOptionsTagHelper : MaskEditorTagHelper
    {
        public MaskEditorOptionsTagHelper(IHtmlHelper htmlHelper) : 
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

            context.Items.Add<MaskEditorTagHelper>(this);
            context.Items.Add<TextEditorModel>(this);
            await output.GetChildContentAsync();

            context.Items.Get<UpdatingColumnSettingTagHelper>().MaskEditorOptions = this;
            output.SuppressOutput();
        }
    }
}
