using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.CustomPaletteTagHelper.ElementName,
        ParentTag = Constants.GeographicScatterAreaSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class CustomPaletteTagHelper : CustomPaletteModel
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

            context.Items.Get<GeographicScatterAreaSeriesModel>().ColorScale = this;
            output.SuppressOutput();
        }
    }
}
