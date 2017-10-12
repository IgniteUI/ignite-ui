using System.Threading.Tasks;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.PivotGrid
{
    [HtmlTargetElement(Constants.DataSourceOptionsTagHelper.ElementName,
        ParentTag = Constants.PivotGridTagHelper.ElementName)]
    [HtmlTargetElement(Constants.DataSourceOptionsTagHelper.ElementName,
        ParentTag = PivotDataSelector.Constants.PivotDataSelectorTagHelper.ElementName)]
    [HtmlTargetElement(Constants.DataSourceOptionsTagHelper.ElementName,
        ParentTag = PivotView.Constants.PivotViewTagHelper.ElementName)]
    [HtmlTargetElement(Constants.DataSourceOptionsTagHelper.ElementName,
        ParentTag = OlapDataSource.Constants.OlapDataSourceTagHelper.ElementName)]
    [RestrictChildren(Constants.XmlaOptionsTagHelper.ElementName,
        Constants.FlatDataOptionsTagHelper.ElementName)]
    public class DataSourceOptionsTagHelper : DataSourceOptions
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

            context.Items.Add<DataSourceOptionsTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<IPivotTagHelper>().DataSourceOptions = this;
            output.SuppressOutput();
        }
    }
}
