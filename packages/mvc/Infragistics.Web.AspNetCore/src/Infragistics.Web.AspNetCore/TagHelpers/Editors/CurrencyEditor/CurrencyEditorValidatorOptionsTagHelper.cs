using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.CurrencyEditor
{
    [HtmlTargetElement(Constants.CurrencyEditorValidatorOptionsTagHelper.ElementName,
    ParentTag = Constants.CurrencyEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.CurrencyEditorTagHelper.ElementName,
        Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
        Validator.Constants.NumberValidatorRuleTagHelper.ElementName,
        Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
        Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
        Validator.Constants.NotificationOptionsTagHelper.ElementName,
        Validator.Constants.PatternValidatorRuleTagHelper.ElementName)]
    public class CurrencyEditorValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<CurrencyEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
