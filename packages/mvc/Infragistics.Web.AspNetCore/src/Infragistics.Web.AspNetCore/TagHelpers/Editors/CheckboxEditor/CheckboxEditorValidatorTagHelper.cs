using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.CheckboxEditor
{
    [HtmlTargetElement(Constants.CheckboxEditorValidatorTagHelper.ElementName,
        ParentTag = Constants.CheckboxEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.CheckboxEditorValidatorTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.CheckBoxEditorOptionsTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName,
        Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
        Validator.Constants.LengthRangeValidatorRuleTagHelper.ElementName,
        Validator.Constants.NumberValidatorRuleTagHelper.ElementName,
        Validator.Constants.PatternValidatorRuleTagHelper.ElementName,
        Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
        Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
        Validator.Constants.NotificationOptionsTagHelper.ElementName)]
    public class CheckboxEditorValidatorTagHelper :  EditorValidatorOptions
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

            context.Items.Get<CheckboxEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
