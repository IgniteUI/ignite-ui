using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Validator
{
    [HtmlTargetElement(Constants.CreditCardValidatorRuleTagHelper.ElementName,
        ParentTag = Constants.ValidatorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class CreditCardValidatorRuleTagHelper : ValidatorRule
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<EditorValidatorOptions>().CreditCard = this;
            output.SuppressOutput();
        }
    }
}
