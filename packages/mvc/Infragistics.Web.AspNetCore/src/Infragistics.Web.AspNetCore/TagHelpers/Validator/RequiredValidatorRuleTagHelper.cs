using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Validator
{
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Combo.Constants.ComboValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Constants.ValidatorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
       ParentTag = Rating.Constants.RatingValidatorOptionsTagHelper.ElementName,
       TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.TextEditor.Constants.TextEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.CurrencyEditor.Constants.CurrencyEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.CheckboxEditor.Constants.CheckboxEditorValidatorTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.NumericEditor.Constants.NumericEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.PercentEditor.Constants.PercentEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.MaskEditor.Constants.MaskEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.RequiredValidatorRuleTagHelper.ElementName,
        ParentTag = Editors.DateEditor.Constants.DateEditorValidatorOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class RequiredValidatorRuleTagHelper : ValidatorRule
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

            context.Items.Get<EditorValidatorOptions>().Required = this;
            output.SuppressOutput();
        }
    }
}
