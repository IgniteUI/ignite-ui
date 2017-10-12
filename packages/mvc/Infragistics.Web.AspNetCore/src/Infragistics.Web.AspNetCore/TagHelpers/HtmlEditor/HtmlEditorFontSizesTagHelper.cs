using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.HtmlEditorFontSizesTagHelper.ElementName,
        ParentTag = Constants.TextToolbarSettingsTagHelper.ElementName)]
    [RestrictChildren(Constants.HtmlEditorFontSizeTagHelper.ElementName)]
    public class HtmlEditorFontSizesTagHelper : BaseTagHelper
    {
    }
}
