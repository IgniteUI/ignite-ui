using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.MaskEditor
{
    [HtmlTargetElement(Constants.MaskEditorValidatorOptionsTagHelper.ElementName,
        ParentTag = Constants.MaskEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.MaskEditorValidatorOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.MaskEditorOptionsTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName,
    Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
    Validator.Constants.NumberValidatorRuleTagHelper.ElementName,
    Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
    Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
    Validator.Constants.NotificationOptionsTagHelper.ElementName,
    Validator.Constants.EmailValidatorRuleTagHelper.ElementName,
    Validator.Constants.DateValidatorRuleTagHelper.ElementName,
    Validator.Constants.LengthRangeValidatorRuleTagHelper.ElementName)]
    public class MaskEditorValidatorOptionsTagHelper : EditorValidatorOptions
    {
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

            context.Items.Add<EditorValidatorOptions>(this);
            await output.GetChildContentAsync();

            context.Items.Get<MaskEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
