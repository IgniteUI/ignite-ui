using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.DateEditor
{
    [HtmlTargetElement(Constants.DateEditorValidatorOptionsTagHelper.ElementName,
        ParentTag = Constants.DateEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.DateEditorValidatorOptionsTagHelper.ElementName,
        ParentTag = Grids.Grid.Features.Updating.Constants.DateEditorOptionsTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName,
       Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
       Validator.Constants.DateValidatorRuleTagHelper.ElementName,
       Validator.Constants.PatternValidatorRuleTagHelper.ElementName,
       Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
       Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
       Validator.Constants.NotificationOptionsTagHelper.ElementName)]
    public class DateEditorValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<DateEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
