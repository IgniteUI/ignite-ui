using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.XmlaOptionsTagHelper.ElementName,
        ParentTag = Constants.DataSourceOptionsTagHelper.ElementName)]
    [RestrictChildren(Constants.MdxSettingsTagHelper.ElementName,
        Constants.XmlaRequestOptionsTagHelper.ElementName)]
    public class XmlaOptionsTagHelper : XmlaOptions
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

            context.Items.Add<XmlaOptionsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<DataSourceOptionsTagHelper>().XmlaOptions = this;
            output.SuppressOutput();
        }
    }
}
