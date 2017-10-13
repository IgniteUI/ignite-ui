using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.XmlaRequestOptionsTagHelper.ElementName,
        ParentTag = Constants.XmlaOptionsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class XmlaRequestOptionsTagHelper : XmlaRequestOptions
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

            context.Items.Get<XmlaOptionsTagHelper>().RequestOptions = this;
            output.SuppressOutput();
        }
    }
}
