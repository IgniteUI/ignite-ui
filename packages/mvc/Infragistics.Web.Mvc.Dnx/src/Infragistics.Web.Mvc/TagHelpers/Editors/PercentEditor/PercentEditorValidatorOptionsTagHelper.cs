using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.PercentEditor
{
    [HtmlTargetElement(Constants.PercentEditorValidatorOptionsTagHelper.ElementName,
        ParentTag = Constants.PercentEditorTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName,
        Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
        Validator.Constants.NumberValidatorRuleTagHelper.ElementName,
        Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
        Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
        Validator.Constants.LengthRangeValidatorRuleTagHelper.ElementName)]
    public class PercentEditorValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<PercentEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
