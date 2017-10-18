using Infragistics.Web.Mvc.Grid;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Grids.Grid
{
    [HtmlTargetElement(Constants.ScrollSettingsTagHelper.ElementName,
        ParentTag = Constants.GridTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.ScrollSettingsTagHelper.ElementName,
        ParentTag = Constants.ColumnLayoutTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class ScrollSettingsTagHelper : ScrollSettings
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

            context.Items.Get<GridModel>().ScrollSettings = this;
            output.SuppressOutput();
        }
    }
}
