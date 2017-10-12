using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Combo
{
    [HtmlTargetElement(Constants.ComboValidatorOptionsTagHelper.ElementName, 
        ParentTag = Constants.ComboTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ComboValidatorOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.ComboEditorOptionsTagHelpers.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName, 
        Validator.Constants.DateValidatorRuleTagHelper.ElementName, 
        Validator.Constants.EmailValidatorRuleTagHelper.ElementName, 
        Validator.Constants.EqualToValidatorRuleTagHelper.ElementName, 
        Validator.Constants.LengthRangeValidatorRuleTagHelper.ElementName, 
        Validator.Constants.NumberValidatorRuleTagHelper.ElementName, 
        Validator.Constants.PatternValidatorRuleTagHelper.ElementName,
        Validator.Constants.RequiredValidatorRuleTagHelper.ElementName, 
        Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
        Validator.Constants.NotificationOptionsTagHelper.ElementName)]
    public class ComboValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<ComboTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
