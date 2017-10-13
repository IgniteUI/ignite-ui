using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Validator
{
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Combo.Constants.ComboValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Constants.ValidatorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
       ParentTag = Rating.Constants.RatingValidatorOptionsTagHelper.ElementName,
       TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.TextEditor.Constants.TextEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.CurrencyEditor.Constants.CurrencyEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.CheckboxEditor.Constants.CheckboxEditorValidatorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.NumericEditor.Constants.NumericEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.PercentEditor.Constants.PercentEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.MaskEditor.Constants.MaskEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.EqualToValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.DateEditor.Constants.DateEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class EqualToValidatorRuleTagHelper : EqualToValidatorRule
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

            context.Items.Get<EditorValidatorOptions>().EqualTo = this;
            output.SuppressOutput();
        }
    }
}
