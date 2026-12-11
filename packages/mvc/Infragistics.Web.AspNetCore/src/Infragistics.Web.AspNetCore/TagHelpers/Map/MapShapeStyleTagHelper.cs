using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.MapShapeStyleTagHelper.ElementName,
        ParentTag = Constants.GeographicShapeSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    [HtmlTargetElement(Constants.MapShapeStyleTagHelper.ElementName,
        ParentTag = Constants.GeographicPolylineSeriesTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class MapShapeStyleTagHelper : ShapeStyleModel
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

            context.Items.Get<GeographicShapeSeriesBaseModel>().ShapeStyle = this;
            output.SuppressOutput();
        }
    }
}
