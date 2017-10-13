using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.TextEditor
{
    [HtmlTargetElement(Constants.TextEditorValidatorOptionsTagHelper.ElementName, 
        ParentTag = Constants.TextEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.TextEditorValidatorOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.TextEditorOptionsTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName,
        Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
        Validator.Constants.NumberValidatorRuleTagHelper.ElementName,
        Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
        Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
        Validator.Constants.NotificationOptionsTagHelper.ElementName,
        Validator.Constants.EmailValidatorRuleTagHelper.ElementName,
        Validator.Constants.DateValidatorRuleTagHelper.ElementName,
        Validator.Constants.LengthRangeValidatorRuleTagHelper.ElementName)]
    public class TextEditorValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<TextEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
