using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.HtmlEditor
{
    [HtmlTargetElement(Constants.ToolbarSettingsTagHelper.ElementName,
        ParentTag = Constants.HtmlEditorTagHelper.ElementName)]
    [RestrictChildren(Constants.CopyPasteToolbarSettingsTagHelper.ElementName,
        Constants.FormattingToolbarSettingsTagHelper.ElementName,
        Constants.InsertObjectToolbarSettingsTagHelper.ElementName,
        Constants.TextToolbarSettingsTagHelper.ElementName)]
    public class ToolbarSettingsTagHelper : BaseTagHelper
    {
    }
}
