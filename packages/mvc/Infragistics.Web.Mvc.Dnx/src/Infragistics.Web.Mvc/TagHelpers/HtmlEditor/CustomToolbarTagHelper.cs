using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.CustomToolbarTagHelper.ElementName,
        ParentTag = Constants.CustomToolbarsSettings.ElementName)]
    [RestrictChildren(Constants.CustomToolbarItemsTagHelper.ElementName)]
    public class CustomToolbarTagHelper : CustomToolbarModel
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

            context.Items.Add<CustomToolbarTagHelper>(this);
            await output.GetChildContentAsync();
            context.Items.Get<HtmlEditorTagHelper>().CustomToolbars.Add(this);
            output.SuppressOutput();
        }
    }
}
