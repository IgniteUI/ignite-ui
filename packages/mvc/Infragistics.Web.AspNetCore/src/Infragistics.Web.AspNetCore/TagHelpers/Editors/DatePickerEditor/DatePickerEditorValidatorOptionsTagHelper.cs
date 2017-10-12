using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Editors.DatePickerEditor
{
    [HtmlTargetElement(Constants.DatePickerEditorValidatorOptionsTagHelper.ElementName,
        ParentTag = Constants.DatePickerEditorTagHelper.ElementName)]
    [RestrictChildren(Validator.Constants.DateValidatorRuleTagHelper.ElementName)]
    public class DatePickerEditorValidatorOptionsTagHelper : EditorValidatorOptions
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

            context.Items.Get<DatePickerEditorTagHelper>().ValidatorOptions = this;
            output.SuppressOutput();
        }
    }
}
