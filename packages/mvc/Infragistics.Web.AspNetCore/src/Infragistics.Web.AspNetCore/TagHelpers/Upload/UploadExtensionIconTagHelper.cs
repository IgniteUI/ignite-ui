using System;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Upload
{
    [HtmlTargetElement(Constants.UploadExtensionIconTagHelper.ElementName,
        ParentTag = Constants.UploadExtensionIconsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class UploadExtensionIconTagHelper : UploadExtensionIcon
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

            context.Items.Get<UploadTagHelper>().FileExtensionIcons.Add(this);
            output.SuppressOutput();
        }
    }
}
