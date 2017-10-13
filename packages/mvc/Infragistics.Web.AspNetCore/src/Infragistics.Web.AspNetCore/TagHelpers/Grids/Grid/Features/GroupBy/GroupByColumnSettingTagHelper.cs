using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.GroupBy
{
    [HtmlTargetElement(Constants.GroupByColumnSettingTagHelper.ElementName,
        ParentTag = Constants.GroupByColumnSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.GroupBySummariesTagHelper.ElementName)]
    public class GroupByColumnSettingTagHelper : GroupByColumnSetting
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

            context.Items.Add<GroupByColumnSettingTagHelper>(this);
            await output.GetChildContentAsync();

            context.Items.Get<GroupByTagHelper>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
