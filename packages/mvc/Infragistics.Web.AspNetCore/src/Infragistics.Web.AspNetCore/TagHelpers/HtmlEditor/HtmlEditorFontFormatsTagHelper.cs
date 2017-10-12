using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.HtmlEditorFontFormatsTagHelper.ElementName,
        ParentTag = Constants.TextToolbarSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.HtmlEditorFontFormatTagHelper.ElementName)]
    public class HtmlEditorFontFormatsTagHelper : BaseTagHelper
    {
    }
}
