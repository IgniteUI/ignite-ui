using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Notifier
{
    [HtmlTargetElement(Constants.HeaderTemplateTagHelper.ElementName, 
        ParentTag = Constants.NotifierTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.HeaderTemplateTagHelper.ElementName,
        ParentTag = Validator.Constants.NotificationOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class HeaderTemplateTagHelper : HeaderTemplate
    {
        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if(output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<NotifierTagHelper>().HeaderTemplate = this;
            output.SuppressOutput();
        }
    }
}
