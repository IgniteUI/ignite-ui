using Infragistics.Web.Mvc.TagHelpers.Notifier;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc.TagHelpers.Validator
{
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Constants.ValidatorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Combo.Constants.ComboValidatorOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Editors.CheckboxEditor.Constants.CheckboxEditorValidatorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Editors.NumericEditor.Constants.NumericEditorValidatorOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Rating.Constants.RatingValidatorOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Editors.TextEditor.Constants.TextEditorValidatorOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Editors.CurrencyEditor.Constants.CurrencyEditorValidatorOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Editors.MaskEditor.Constants.MaskEditorValidatorOptionsTagHelper.ElementName)]
    [HtmlTargetElement(Constants.NotificationOptionsTagHelper.ElementName,
        ParentTag = Editors.DateEditor.Constants.DateEditorValidatorOptionsTagHelper.ElementName)]
    [RestrictChildren(Notifier.Constants.NotifierMessagesTagHelper.ElementName,
        Notifier.Constants.HeaderTemplateTagHelper.ElementName,
        Notifier.Constants.ContentTemplateTagHelper.ElementName)]

    public class NotificationOptionsTagHelper : NotifierTagHelper
    {
        public NotificationOptionsTagHelper(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }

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

            context.Items.Get<EditorValidatorOptions>().NotificationOptions = this;

            context.Items.Add<NotifierTagHelper>(this);
            await output.GetChildContentAsync();

            output.SuppressOutput();
        }
    }
}
