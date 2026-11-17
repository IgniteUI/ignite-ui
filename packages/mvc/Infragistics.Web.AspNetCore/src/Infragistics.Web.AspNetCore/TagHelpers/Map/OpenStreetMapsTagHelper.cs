using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Map
{
    [HtmlTargetElement(Constants.OpenStreetMapsTagHelper.ElementName,
        ParentTag = Constants.MapTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class OpenStreetMapsTagHelper : OpenStreetMapsModel
    {
    }
}
