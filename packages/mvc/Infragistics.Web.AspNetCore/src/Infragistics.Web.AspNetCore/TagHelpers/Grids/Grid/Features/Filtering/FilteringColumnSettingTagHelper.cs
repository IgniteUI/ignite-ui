using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Filtering
{
    [HtmlTargetElement(Constants.FilteringColumnSettingTagHelper.ElementName,
        ParentTag = Constants.FilteringColumnSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.FilteringCustomConditionsTagHelper.ElementName,
        Constants.FilteringDefaultExpressionsTagHelper.ElementName)]
    public class FilteringColumnSettingTagHelper : ColumnFilteringSetting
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
            
            await output.GetChildContentAsync();

            context.Items.Get<GridFiltering>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
