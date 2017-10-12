using System;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.TreeGrid
{
    [HtmlTargetElement(Constants.TreeGridDataSourceSettingsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class TreeGridDataSourceSettingsTagHelper : TreeGridDataSourceSettings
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

            context.Items.Get<TreeGridModel>().DataSourceSettings = this;
            output.SuppressOutput();
        }
    }
}
