using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.GridOptionsTagHelper.ElementName,
        ParentTag = Constants.PivotGridTagHelper.ElementName)]
    [HtmlTargetElement(Constants.GridOptionsTagHelper.ElementName,
        ParentTag = PivotView.Constants.PivotViewTagHelper.ElementName)]
    [RestrictChildren(Constants.GridFeaturesTagHelper.ElementName)]
    public class GridOptionsTagHelper : GridOptions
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

            context.Items.Add<GridOptionsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<PivotGridTagHelper>().GridOptions = this;
            output.SuppressOutput();
        }
    }
}
