using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Splitter
{
    /// <summary>
    /// Empty class for visual studio intellisense
    /// </summary>
    [HtmlTargetElement(Constants.SplitterPanelSettingsTagHelper.ElementName,
        ParentTag = Constants.SplitterTagHelper.ElementName)]
    [RestrictChildren(Constants.SplitterPanelSettingTagHelper.ElementName)]
    public class SplitterPanelSettingsTagHelper : TagHelper
    {
    }
}
