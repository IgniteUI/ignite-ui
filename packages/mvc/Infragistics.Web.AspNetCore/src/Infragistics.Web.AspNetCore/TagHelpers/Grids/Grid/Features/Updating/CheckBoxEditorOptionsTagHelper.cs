using Infragistics.Web.Mvc.TagHelpers.Editors.CheckboxEditor;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Updating
{
    [HtmlTargetElement(Constants.CheckBoxEditorOptionsTagHelper.ElementName,
        ParentTag = Constants.UpdatingColumnSettingTagHelper.ElementName)]
    [RestrictChildren(Editors.CheckboxEditor.Constants.CheckboxEditorValidatorTagHelper.ElementName)]
    public class CheckBoxEditorOptionsTagHelper : CheckboxEditorTagHelper
    {
        public CheckBoxEditorOptionsTagHelper(IHtmlHelper htmlHelper)
            :   base(htmlHelper)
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

            context.Items.Add<CheckboxEditorTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<UpdatingColumnSettingTagHelper>().CheckBoxEditorOptions = this;
            output.SuppressOutput();
        }
    }
}
