using Infragistics.Web.Mvc.TagHelpers.Editors.NumericEditor;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.NumericEditorOptionsTagHelper.ElementName,
        ParentTag = Constants.UpdatingColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Editors.NumericEditor.Constants.NumericEditorValidatorOptionsTagHelper.ElementName,
        Editors.Editor.Constants.EditorLocaleOptionsTagHelper.ElementName)]
    public class NumericEditorOptionsTagHelper : NumericEditorTagHelper
    {
        public NumericEditorOptionsTagHelper(IHtmlHelper htmlHelper) : 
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

            context.Items.Add<NumericEditorTagHelper>(this);
            context.Items.Add<TextEditorModel>(this); 
            await output.GetChildContentAsync();

            context.Items.Get<UpdatingColumnSettingTagHelper>().NumericEditorOptions = this;
            output.SuppressOutput();
        }
    }
}
