using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.HtmlEditorFontNamesTagHelper.ElementName,
        ParentTag = Constants.TextToolbarSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.HtmlEditorFontNameTagHelper.ElementName)]
    public class HtmlEditorFontNamesTagHelper : BaseTagHelper
    {
    }
}
