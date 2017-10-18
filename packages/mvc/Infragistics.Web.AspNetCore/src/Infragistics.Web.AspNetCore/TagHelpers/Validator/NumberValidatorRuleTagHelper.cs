using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Validator
{
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
        ParentTag = Combo.Constants.ComboTagHelper.ElementName, 
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
        ParentTag = Constants.ValidatorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
       ParentTag = Rating.Constants.RatingValidatorOptionsTagHelper.ElementName,
       TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.TextEditor.Constants.TextEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.CurrencyEditor.Constants.CurrencyEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.NumericEditor.Constants.NumericEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.PercentEditor.Constants.PercentEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NumberValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.MaskEditor.Constants.MaskEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class NumberValidatorRuleTagHelper : NumberValidatorRule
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

            context.Items.Get<EditorValidatorOptions>().Number = this;
            output.SuppressOutput();
        }
    }
}
