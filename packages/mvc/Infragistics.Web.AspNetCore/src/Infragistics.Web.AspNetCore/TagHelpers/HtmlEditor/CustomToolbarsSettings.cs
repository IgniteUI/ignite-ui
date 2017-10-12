using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.CustomToolbarsSettings.ElementName,
        ParentTag = Constants.HtmlEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.CustomToolbarTagHelper.ElementName)]
    public class CustomToolbarsSettings : BaseTagHelper
    {
    }
}
