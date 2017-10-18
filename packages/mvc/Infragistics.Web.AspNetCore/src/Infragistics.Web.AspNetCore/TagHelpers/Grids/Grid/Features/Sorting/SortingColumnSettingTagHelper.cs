using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Features.Sorting
{
    [HtmlTargetElement(Constants.SortingColumnSettingTagHelper.ElemetnName,
        ParentTag = Constants.SortingColumnSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class SortingColumnSettingTagHelper : ColumnSortingSetting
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

            context.Items.Get<GridSorting>().ColumnSettings.Add(this);
            output.SuppressOutput();
        }
    }
}
