using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Notifier
{
    [HtmlTargetElement(Constants.NotifierMessagesTagHelper.ElementName,
        ParentTag = Constants.NotifierTagHelper.ElementName, 
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.NotifierMessagesTagHelper.ElementName,
        ParentTag = Validator.Constants.NotificationOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class NotifierMessagesTagHelper : NotifierMessages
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

            context.Items.Get<NotifierTagHelper>().Messages = this;
            output.SuppressOutput();
        }
    }
}
