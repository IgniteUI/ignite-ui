using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.FlatDataOptionsTagHelper.ElementName, 
        ParentTag = Constants.DataSourceOptionsTagHelper.ElementName)]
    [RestrictChildren(Constants.FlatDataSourceMetadataTagHelper.ElementName)]
    public class FlatDataOptionsTagHelper : FlatDataOptions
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

            context.Items.Add<FlatDataOptionsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<DataSourceOptionsTagHelper>().FlatDataOptions = this;
            output.SuppressOutput();
        }
    }
}
