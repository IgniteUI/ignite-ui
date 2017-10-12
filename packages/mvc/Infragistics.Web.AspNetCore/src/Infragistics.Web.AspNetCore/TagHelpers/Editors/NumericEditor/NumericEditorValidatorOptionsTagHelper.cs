using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.NumericEditor
{
    [HtmlTargetElement(Constants.NumericEditorValidatorOptionsTagHelper.ElementName,
         ParentTag = Constants.NumericEditorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NumericEditorValidatorOptionsTagHelper.ElementName,
         ParentTag = Grids.Grid.Features.Updating.Constants.NumericEditorOptionsTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName,
           Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
        Validator.Constants.PatternValidatorRuleTagHelper.ElementName,
           Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
           Validator.Constants.NotificationOptionsTagHelper.ElementName)]
    public class NumericEditorValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<NumericEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
