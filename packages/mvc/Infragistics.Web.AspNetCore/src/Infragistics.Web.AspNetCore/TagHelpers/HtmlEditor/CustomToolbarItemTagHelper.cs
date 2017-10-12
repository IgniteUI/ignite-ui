using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.CustomToolbarItemTagHelper.ElementName,
        ParentTag = Constants.CustomToolbarItemsTagHelper.ElementName)]
    [RestrictChildren(Constants.ToolbarCustomItemPropertiesTagHelper.ElementName)]
    public class CustomToolbarItemTagHelper : ToolbarCustomItemModel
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

            context.Items.Add<CustomToolbarItemTagHelper>(this);
            await output.GetChildContentAsync();
            context.Items.Get<CustomToolbarTagHelper>().Items.Add(this);
            output.SuppressOutput();
        }
    }
}
