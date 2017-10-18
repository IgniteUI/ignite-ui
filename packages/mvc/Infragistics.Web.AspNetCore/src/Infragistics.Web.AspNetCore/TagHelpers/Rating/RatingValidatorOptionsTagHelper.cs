using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Rating
{
    [HtmlTargetElement(Constants.RatingValidatorOptionsTagHelper.ElementName, 
        ParentTag = Constants.RatingTagHelper.ElementName)]
    [HtmlTargetElement(Grids.Grid.Features.Updating.Constants.RatingEditorOptionsTagHelper.ElementName,
        ParentTag = Constants.RatingTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.CustomValidatorRuleTagHelper.ElementName,
        Validator.Constants.EqualToValidatorRuleTagHelper.ElementName,
        Validator.Constants.NumberValidatorRuleTagHelper.ElementName,
        Validator.Constants.RequiredValidatorRuleTagHelper.ElementName,
        Validator.Constants.ValueRangeValidatorRuleTagHelper.ElementName,
        Validator.Constants.NotificationOptionsTagHelper.ElementName)]
    public class RatingValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<RatingTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
