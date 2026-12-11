using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Upload
{
    [HtmlTargetElement(Constants.UploadExtensionIconsTagHelper.ElementName, 
        ParentTag = Constants.UploadTagHelper.ElementName)]
    [RestrictChildren(Constants.UploadExtensionIconTagHelper.ElementName)]
    public class UploadExtensionIconsTagHelper : BaseTagHelper
    {
    }
}
