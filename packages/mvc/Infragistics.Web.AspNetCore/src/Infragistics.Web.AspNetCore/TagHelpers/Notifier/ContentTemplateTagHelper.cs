using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Notifier
{
    [HtmlTargetElement(Constants.ContentTemplateTagHelper.ElementName,
        ParentTag = Constants.NotifierTagHelper.ElementName)]
    [HtmlTargetElement(Constants.ContentTemplateTagHelper.ElementName,
        ParentTag = Validator.Constants.NotificationOptionsTagHelper.ElementName)]
    public class ContentTemplate : BaseTagHelper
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

            var content = await output.GetChildContentAsync();
            context.Items.Get<NotifierTagHelper>().ContentTemplate = content.GetContent();
            output.SuppressOutput();
        }
    }
}
